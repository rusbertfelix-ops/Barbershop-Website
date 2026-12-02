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

const featureGrid = document.getElementById("featureGrid"); 

// ----- Services Data (Array of Objects) ----- // 
const services = [ // Starts the services array.
    { // Starts the first service object.
        
        title: "Classic Haircut", // Stores the first service name.
        text: "Timeless cuts with modern precision tailored to your style.", // Stores the first service description.
        image:  "assets/images/feature-1.jpg" // Stores the first service image path.
    }, // Ends the first service object.
    { // Starts the second service object.
        
        title: "Beard Trim", // Stores the second service name.
        text: "Shape and line-up your beard for a clean, sharp finish.", // Stores the second service description.
        image: "assets/images/feature-2.jpg" // Stores the second service image path.
    }, // Ends the second service object.
    { // Starts the third service object.
        
        title: "Straight Razor Shave", // Stores the third service name.
        text: "Hot towel treatment with a smooth traditional shave.", // Stores the third service description.
        image: "assets/images/feature-3.jpg" // Stores the third service image path.
    } // Ends the third service object.
]; // Ends the services array.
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
// Reusable function with paremeter ( practice pattern)
 
// ----- Event Listeners -----
setCurrentYear(); 

if (menuBtn) { 
    menuBtn.addEventListener("click", () => { 
        toggleMobileMenu();
    });
}
if (mobileMenu) { 
    mobileMenu.addEventListener("click", (event) => { 
    
        if (event.target.tagName === "A") { 
            closeMobileMenu();
        }
    });
}
if (ctaBtn) {
    ctaBtn.addEventListener("click", () => {
        updateHeadingText("Booking coming next — great choice!");
    });
     }

     if ( callBtn) {
        callBtn.addEventListener("click", () => {
            if (phoneLink) {
            updateHeadingText("Calling us at" + phoneLink.textContent);
            } else {
            updateHeadingText("Call feature comming next!.");
            }
        });
        }
// // ----- Render Features using forEach -----
// const renderFeatures = () => {
//     if (!featureGrid) return;
//     services.forEach(service => {
//         const card = document.createElement("article");
//         card.classList.add("feature-card"); 
//         card.innerHTML = `
//             <img src="${service.image}" alt="${service.title}" class="feature-img"
//             />
//             <h3 class="feature-title">${service.title}</h3>
//             <p class="feature-text">${service.text}</p>`
//             ;
//         featureGrid.appendChild(card);
//     });
//     };
   

const renderFeaturesMap = () => {
    const cardsHTML = services.map(service => {
        return `
            <article class="feature-card">
                <img src="${service.image}" alt="${service.title}" class="feature-img" />
                <h3 class="feature-title">${service.title}</h3>
                <p class="feature-text">${service.text}</p>
            </article>
        `;
    }).join("")// Join the array of strings into a single string
    featureGrid.innerHTML = cardsHTML;
};
renderFeaturesMap();
// renderFeatures();
// window.addEventListener("scroll", handleHeaderOnScroll);
// // run once on page load in case user redreshes mid-scrolls
// handleHeaderOnScroll();