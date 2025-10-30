document.addEventListener('DOMContentLoaded', () => {

    // Smooth scrolling for navigation links

    document.querySelectorAll('nav a').forEach(anchor => {

        anchor.addEventListener('click', function (e) {

            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({

                behavior: 'smooth'

            });

        });

    });

    // You could add more interactive elements here, e.g.,

    // a subtle fade-in animation for sections as they come into view

    // using an Intersection Observer API.

    // Example: Simple console log to confirm JS is working

    console.log("Portfolio JavaScript loaded!");

});