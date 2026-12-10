
/* ==========================================
   AR AUTOMATION SYSTEMS
   Navigation + Interaction System
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* MOBILE NAVIGATION */

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    function closeMenu() {
        if (!menuToggle || !navigation) return;

        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    }

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        document.addEventListener("click", function (event) {
            const clickedInsideMenu = navigation.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }
        });
    }


    /* CURRENT YEAR */

    document.querySelectorAll("[data-year]").forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });


    /* ACTIVE NAVIGATION */

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".navigation a").forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    });


    /* LOGO FALLBACK */

    document.querySelectorAll(".logo-placeholder img").forEach(function (logo) {

        function showFallback() {
            logo.style.display = "none";

            const fallback = logo.nextElementSibling;

            if (fallback) {
                fallback.style.display = "grid";
            }
        }

        logo.addEventListener("error", showFallback);

        if (logo.complete && logo.naturalWidth === 0) {
            showFallback();
        }
    });


    /* SCROLL REVEAL ANIMATIONS */

    const revealSelectors = [
        ".section-heading",
        ".service-card",
        ".services-grid > *",
        ".process-card",
        ".approach-item",
        ".ar-service-card",
        ".ar-approach-item",
        ".combined-grid > div",
        ".ar-approach-copy",
        ".system-box",
        ".contact-info",
        ".contact-form-wrapper",
        ".cta-section .container",
        ".ar-final-cta .container"
    ];

    const revealElements = document.querySelectorAll(
        revealSelectors.join(",")
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, currentObserver) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        currentObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(function (element, index) {

            if (!element.hasAttribute("data-reveal")) {
                element.setAttribute("data-reveal", "up");
            }

            if (
                element.matches(
                    ".service-card, .ar-service-card, .process-card"
                )
            ) {
                element.style.transitionDelay =
                    (index % 4) * 70 + "ms";
            }

            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });
    }


    /* BUTTON PRESS FEEDBACK */

    document.querySelectorAll(".btn, .ar-button").forEach(function (button) {

        button.addEventListener("pointerdown", function () {
            button.style.transform = "scale(.97)";
        });

        ["pointerup", "pointerleave", "pointercancel"].forEach(
            function (eventName) {

                button.addEventListener(eventName, function () {
                    button.style.transform = "";
                });
            }
        );
    });


    /* CONTACT CONFIGURATION */

    window.AR_CONTACT = {
        whatsapp: "919241318798"
    };


    /* CONTACT FORM TO WHATSAPP */

    window.sendToWhatsApp = function (event) {

        if (event) {
            event.preventDefault();
        }

        const form = event ? event.target : null;

        if (!form) return;

        const formData = new FormData(form);

        const name = formData.get("name") || "";
        const phone = formData.get("phone") || "";
        const service = formData.get("service") || "";
        const message = formData.get("message") || "";

        const whatsappMessage = [
            "Hello AR Automation Systems,",
            "",
            "I would like to discuss a requirement.",
            "",
            "Name: " + name,
            "Phone: " + phone,
            "Service: " + service,
            "Requirement: " + message
        ].join("\n");

        const whatsappURL =
            "https://wa.me/" +
            window.AR_CONTACT.whatsapp +
            "?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    };


    console.log("AR Automation Systems loaded successfully.");

});
