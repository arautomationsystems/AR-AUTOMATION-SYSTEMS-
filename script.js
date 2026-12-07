
/* =====================================
   AR AUTOMATION SYSTEMS
   Main JavaScript
===================================== */


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");

const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


/* CLOSE MENU AFTER CLICK */

if (navigation) {

    const navLinks = navigation.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("open");

            if (menuToggle) {

                menuToggle.textContent = "☰";

                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    });

}


/* CURRENT YEAR */

const yearElements = document.querySelectorAll("[data-year]");

yearElements.forEach(function (element) {

    element.textContent = new Date().getFullYear();

});


/* ACTIVE NAVIGATION LINK */

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".navigation a").forEach(function (link) {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {

        link.classList.add("active");

    } else {

        link.classList.remove("active");

    }

});


/* LOGO IMAGE FALLBACK */

document.querySelectorAll(".logo-placeholder img").forEach(function (logo) {

    logo.addEventListener("error", function () {

        logo.style.display = "none";

        const fallback = logo.nextElementSibling;

        if (fallback) {

            fallback.style.display = "grid";

        }

    });

});


/* FUTURE WHATSAPP AND EMAIL CONFIGURATION

   We will add the actual contact details later.
   Do not put API keys or private credentials here.

*/

const AR_CONTACT = {

    whatsapp: "",

    email: ""

};

console.log("AR Automation Systems website loaded successfully.");
