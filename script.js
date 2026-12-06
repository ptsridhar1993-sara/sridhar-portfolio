
/* ==========================================
   SRIDHAR PORTFOLIO
   MAIN JAVASCRIPT
========================================== */


/* ==========================================
   1. AUTOMATIC COPYRIGHT YEAR
========================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* ==========================================
   2. MOBILE NAVIGATION
========================================== */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

        mainNav.classList.toggle("active");

        const isOpen = mainNav.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Close menu after clicking a navigation link

    const navLinks = mainNav.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mainNav.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // Close menu when clicking outside

    document.addEventListener("click", function (event) {

        const clickedInsideMenu = mainNav.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            mainNav.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* ==========================================
   3. PORTFOLIO CATEGORY FILTER
========================================== */

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all buttons

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });


        // Add active class to selected button

        button.classList.add("active");


        // Get selected category

        const selectedCategory = button.getAttribute("data-filter");


        // Filter portfolio projects

        projectCards.forEach(function (card) {

            const projectCategory = card.getAttribute("data-category");

            if (
                selectedCategory === "all" ||
                selectedCategory === projectCategory
            ) {

                card.classList.remove("hide");

            } else {

                card.classList.add("hide");

            }

        });

    });

});


/* ==========================================
   4. SMOOTH SCROLL NAVIGATION
========================================== */

const internalLinks = document.querySelectorAll('a[href^="#"]');

internalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* ==========================================
   5. NAVIGATION ACTIVE STATE
========================================== */

const sections = document.querySelectorAll("main section[id]");

const navigationLinks = document.querySelectorAll(".main-nav a");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    navigationLinks.forEach(function (link) {

                        link.classList.remove("nav-active");

                        if (
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        ) {

                            link.classList.add("nav-active");

                        }

                    });

                }

            });

        },

        {
            root: null,
            threshold: 0,
            rootMargin: "-25% 0px -65% 0px"
        }

    );


    sections.forEach(function (section) {

        sectionObserver.observe(section);

    });

}


/* ==========================================
   6. PORTFOLIO IMAGE LOADING
========================================== */

const portfolioImages = document.querySelectorAll(
    ".project-image img, .hero-frame img, .profile-image img"
);

portfolioImages.forEach(function (image) {

    image.addEventListener("error", function () {

        console.warn("Image not found:", image.src);

    });

});


/* ==========================================
   7. CONSOLE MESSAGE
========================================== */

console.log(
    "%c SRIDHAR PORTFOLIO ",
    "background:#39c95a;color:#171717;padding:10px;font-weight:bold;"
);

console.log("Welcome to my creative portfolio!");


/* ==========================================
   END OF JAVASCRIPT
========================================== */

/* ==========================================
   SRIDHAR PORTFOLIO
   3D SCROLL ANIMATION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // SCROLL PROGRESS BAR

    const progress = document.createElement("div");
    progress.className = "scroll-progress";
    document.body.appendChild(progress);


    // SELECT ELEMENTS

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-content, " +
        ".profile-image, .project-card, " +
        ".skill-block, .contact-panel, " +
        ".hero-intro, .hero-meta, .hero-actions"
    );

    revealElements.forEach((element, index) => {

        element.classList.add("reveal-3d");

        // Stagger animation

        if (
            element.classList.contains("project-card") ||
            element.classList.contains("skill-block")
        ) {
            element.style.transitionDelay =
                `${(index % 3) * 120}ms`;
        }
    });


    // LEFT AND RIGHT ENTRANCE

    document.querySelectorAll(".profile-image").forEach(el => {
        el.classList.remove("reveal-3d");
        el.classList.add("reveal-left");
    });

    document.querySelectorAll(".about-content").forEach(el => {
        el.classList.remove("reveal-3d");
        el.classList.add("reveal-right");
    });


    // INTERSECTION OBSERVER

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    document.querySelectorAll(
        ".reveal-3d, .reveal-left, .reveal-right"
    ).forEach(element => {
        observer.observe(element);
    });


    // SCROLL PROGRESS

    let ticking = false;

    function updateScroll() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        progress.style.width = percentage + "%";


        // HERO 3D PARALLAX

        const heroFrame = document.querySelector(".hero-frame");

        if (heroFrame && scrollTop < window.innerHeight) {

            const movement = scrollTop * 0.16;
            const rotation = scrollTop * 0.008;

            heroFrame.style.transform =
                `translate3d(0, ${movement}px, 0)
                 rotateY(${-5 + rotation}deg)
                 rotateX(${3 - rotation}deg)`;
        }

        ticking = false;
    }


    window.addEventListener("scroll", () => {

        if (!ticking) {
            window.requestAnimationFrame(updateScroll);
            ticking = true;
        }

    }, { passive: true });


    updateScroll();

});
