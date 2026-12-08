<?php

use App\Http\Controllers\Admin\BlogController as AdminBlogController;
use App\Http\Controllers\Admin\ContactController as AdminContactController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\ContactController;
use Illuminate\Support\Facades\Route;

// ---------------------------------------------------------------
// Public site (Blade views). Replace the starter kit's Welcome page
// with your Blade home page when you build the front end.
// ---------------------------------------------------------------
// Route::inertia('/', 'Welcome')->name('home');
Route::view('/', 'home')->name('home');
Route::view('/about', 'about')->name('about');
Route::view('/contact', 'contact')->name('contact');
// throttle:5,1 = at most 5 messages per minute from one visitor, to slow down spam
Route::post('/contact', [ContactController::class, 'store'])->middleware('throttle:5,1')->name('contact.store');
// Route::view('/blog', 'blog.index')->name('blog');
Route::get('/blog', [BlogController::class, 'index'])->name('blog');
Route::get('/blog/{blog:slug}', [BlogController::class, 'show'])->name('blog.show');
// ---------------------------------------------------------------
// CMS: everything in here requires Zoe to be logged in
// ---------------------------------------------------------------
Route::middleware(['auth', 'verified'])->group(function () {

    // The CMS home page. URL is /admin, but the route keeps the name
    // 'dashboard' because the starter kit's sidebar and logo link to it by name.
    Route::get('admin', [DashboardController::class, 'index'])->name('dashboard');

    Route::prefix('admin')->name('admin.')->group(function () {
        // Blog posts: list, new, edit, delete. There's no admin "show" page;
        // the Edit page links to the post on the public site instead.
        Route::resource('blogs', AdminBlogController::class)->except(['show']);

        // Contact form messages: inbox/spam folders, read, reply by email, mark as spam, delete
        Route::get('contacts', [AdminContactController::class, 'index'])->name('contacts.index');
        Route::delete('contacts/spam', [AdminContactController::class, 'emptySpam'])->name('contacts.spam.empty');
        Route::get('contacts/{contact}', [AdminContactController::class, 'show'])->name('contacts.show')->whereNumber('contact');
        Route::post('contacts/{contact}/reply', [AdminContactController::class, 'reply'])->name('contacts.reply')->whereNumber('contact');
        Route::patch('contacts/{contact}/spam', [AdminContactController::class, 'updateSpam'])->name('contacts.spam.update')->whereNumber('contact');
        Route::delete('contacts/{contact}', [AdminContactController::class, 'destroy'])->name('contacts.destroy')->whereNumber('contact');

        // Add these once their controllers exist:
        // Route::resource('media', MediaController::class);
    });
});

require __DIR__.'/settings.php';
