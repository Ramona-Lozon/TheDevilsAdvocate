import { navbar } from './modules/navbar.js';
import { contactForm } from './modules/contactForm.js'

if (document.body.dataset.page === 'home') {
    console.log('Home Page');
    navbar();
} else if (document.body.dataset.page === 'about') {
    console.log('About Page');
    navbar();
} else if (document.body.dataset.page === 'blog') {
    console.log('Blog Directory')
    navbar();
} else if (document.body.dataset.page === 'blogpost') {
    console.log('Blog Post Page');
    navbar();
} else if (document.body.dataset.page === 'blogpost2') {
    console.log('Blog Post Page')
    navbar();
} else if (document.body.dataset.page === 'contact') {
    console.log('Contact Page')
    navbar();
    contactForm();
}