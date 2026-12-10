
/* ==========================================
   AR AUTOMATION SYSTEMS
   Navigation + Motion System
========================================== */

/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}

/* CLOSE MOBILE MENU AFTER NAVIGATION */

if (navigation) {
    navigation.querySelectorAll("a").forEach(function (link) {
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

document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = new Date().getFullYear();
});

/* ACTIVE NAVIGATION */

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".navigation a").forEach(function (link) {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }
});

/* LOGO FALLBACK */

document.querySelectorAll(".logo-placeholder img").forEach(function (logo) {
    logo.addEventListener("error", function () {
        logo.style.display = "none";

        const fallback = logo.nextElementSibling;

        if (fallback) {
            fallback.style.display = "grid";
        }
    });
});

/* SCROLL REVEAL ANIMATIONS */

(function () {
    const revealSelectors = [
        ".section-heading",
        ".service-card",
        ".services-grid > *",
        ".process-card",
        ".approach-item",
        ".ar-service-card",
        ".ar-approach-item",
        ".portfolio-card",
        ".ar-project-card",
        ".combined-grid > div",
        ".contact-info",
        ".contact-form-wrapper",
        ".cta-section .container",
        ".ar-final-cta .container"
    ];

    const elements = document.querySelectorAll(revealSelectors.join(","));

    elements.forEach(function (element, index) {
        if (!element.hasAttribute("data-reveal")) {
            element.setAttribute("data-reveal", "up");
        }

        if (
            element.matches(
                ".service-card, .ar-service-card, .process-card, .portfolio-card, .ar-project-card"
            )
        ) {
            element.style.transitionDelay = (index % 4) * 80 + "ms";
        }
    });

    if (!("IntersectionObserver" in window)) {
        elements.forEach(function (element) {
            element.classList.add("is-visible");
        });
        return;
    }

    const observer = new IntersectionObserver(function (entries, currentObserver) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                currentObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
    });

    elements.forEach(function (element) {
        observer.observe(element);
    });
})();

/* BUTTON PRESS FEEDBACK */

document.querySelectorAll(".btn, .ar-button").forEach(function (button) {
    button.addEventListener("pointerdown", function () {
        button.style.transform = "scale(.97)";
    });

    ["pointerup", "pointerleave", "pointercancel"].forEach(function (eventName) {
        button.addEventListener(eventName, function () {
            button.style.transform = "";
        });
    });
});

/* CONTACT DETAILS */

const AR_CONTACT = {
    whatsapp: "919241318798",
    email: ""
};

console.log("AR Automation Systems motion system loaded.");
