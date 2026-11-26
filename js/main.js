// =========================
// File: js/main.js
// Vintage Barbershop Project
// =========================
// ----- DOM Elements -----

// Finds the element that displays the year.
const yearEl = document.getElementById("year");

// Finds the mobile menu button.
const menuBtn = document.getElementById("menuBtn");

// Finds the mobile navigation menu.
const mobileMenu = document.getElementById("mobileMenu");

// Finds the call-to-action button.
const ctaBtn = document.getElementById("ctaBtn");

// Finds the call button.
const callBtn = document.getElementById("callBtn");

// Finds the phone number link.
const phoneLink = document.getElementById("phoneLink");

// Finds the main hero heading.
const heading = document.getElementById("heroHeading");


// ----- Helpers / Functions -----

// Update footer year automatically.

// Creates an arrow function to update the year.
const setCurrentYear = () => {

    // Gets the current date and time.
    const now = new Date();

    // Displays the current year inside the HTML.
    yearEl.textContent = now.getFullYear();
};


// Toggle mobile menu open/close.

// Keeps track of whether the menu is open.
// False means the menu starts closed.
let isMenuOpen = false;

// Creates an arrow function to control the menu.
const toggleMobileMenu = () => {

    // Stops the function if the menu doesn't exist.
    if (!mobileMenu) return;

    // Checks whether the menu is closed.
    if (isMenuOpen === false) {

        // Adds the CSS class that opens the menu.
        mobileMenu.classList.add("is-open");

        // Records that the menu is now open.
        isMenuOpen = true;

    } else {

        // Removes the CSS class to close the menu.
        mobileMenu.classList.remove("is-open");

        // Records that the menu is now closed.
        isMenuOpen = false;
    }
};