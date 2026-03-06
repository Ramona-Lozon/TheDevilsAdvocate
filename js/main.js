import { navbar } from './modules/navbar.js';
import { contactForm } from './modules/contactForm.js'

if (document.body.dataset.page === 'home') {
    navbar();
} else if (document.body.dataset.page === 'about') {
    navbar();
} else if (document.body.dataset.page === 'contact') {
    navbar();
    contactForm();
}