
/* =========================================
   AGRITECH - JAVASCRIPT
========================================= */

// Wait until the HTML document is loaded
document.addEventListener("DOMContentLoaded", function () {

    // Select navigation elements
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    // Mobile navigation toggle
    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            // Update accessibility state
            const isOpen = navLinks.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.innerHTML = isOpen ? "&times;" : "&#9776;";

        });


        // Close menu after clicking a navigation link
        const navigationItems = navLinks.querySelectorAll("a");

        navigationItems.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML = "&#9776;";

            });

        });


        // Close menu when clicking outside
        document.addEventListener("click", function (event) {

            const clickedInsideMenu = navLinks.contains(event.target);

            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML = "&#9776;";

            }

        });


        // Close menu when resizing to desktop
        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML = "&#9776;";

            }

        });

    }

});
