
/* ==========================================
   SRIDHAR PORTFOLIO
   PREMIUM INTERACTIVE 3D JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* 1. COPYRIGHT YEAR */

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* 2. MOBILE NAVIGATION */

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {

            const isOpen = mainNav.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        mainNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mainNav.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

        document.addEventListener("click", event => {

            if (
                !mainNav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                mainNav.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

    }


    /* 3. PORTFOLIO CATEGORY FILTER */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;

            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            projectCards.forEach(card => {

                const shouldShow =
                    selectedFilter === "all" ||
                    card.dataset.category === selectedFilter;

                card.hidden = !shouldShow;

            });

        });

    });


    /* 4. SMOOTH SCROLL */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: reducedMotion ? "auto" : "smooth",
                    block: "start"
                });

            }

        });

    });


    /* 5. NAVIGATION ACTIVE STATE */

    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(".main-nav a");

    if ("IntersectionObserver" in window) {

        const navObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navigationLinks.forEach(link => {

                        link.classList.toggle(
                            "nav-active",
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        );

                    });

                }

            });

        }, {
            threshold: 0,
            rootMargin: "-25% 0px -65% 0px"
        });

        sections.forEach(section => navObserver.observe(section));

    }


    /* 6. 3D SCROLL REVEAL */

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-content, " +
        ".profile-image, " +
        ".project-card, " +
        ".skill-block, " +
        ".contact-panel, " +
        ".hero-intro, " +
        ".hero-meta, " +
        ".hero-actions"
    );

    if (reducedMotion) {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

    } else if ("IntersectionObserver" in window) {

        revealElements.forEach((element, index) => {

            element.classList.add("reveal-3d");

            if (
                element.classList.contains("project-card") ||
                element.classList.contains("skill-block")
            ) {

                element.style.setProperty(
                    "--reveal-delay",
                    `${(index % 3) * 100}ms`
                );

            }

        });


        // About image comes from left

        document.querySelectorAll(".profile-image").forEach(element => {

            element.classList.remove("reveal-3d");
            element.classList.add("reveal-left");

        });


        // About content comes from right

        document.querySelectorAll(".about-content").forEach(element => {

            element.classList.remove("reveal-3d");
            element.classList.add("reveal-right");

        });


        const revealObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        });


        document.querySelectorAll(
            ".reveal-3d, .reveal-left, .reveal-right"
        ).forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

    }


    /* 7. 3D PROJECT CARD MOUSE TILT */

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!reducedMotion && finePointer) {

        projectCards.forEach(card => {

            card.addEventListener("pointermove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateY =
                    ((x - centerX) / centerX) * 5;

                const rotateX =
                    ((centerY - y) / centerY) * 5;

                card.style.setProperty(
                    "--card-rotate-x",
                    `${rotateX}deg`
                );

                card.style.setProperty(
                    "--card-rotate-y",
                    `${rotateY}deg`
                );

            });

            card.addEventListener("pointerleave", () => {

                card.style.setProperty("--card-rotate-x", "0deg");
                card.style.setProperty("--card-rotate-y", "0deg");

            });

        });

    }


    /* 8. HERO 3D SCROLL PARALLAX */

    const heroFrame = document.querySelector(".hero-frame");

    let ticking = false;

    function updateScroll() {

        const scrollTop = window.scrollY;

        // Scroll progress

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        if (progress) {
            progress.style.width = percentage + "%";
        }


        // Hero perspective movement

        if (heroFrame && !reducedMotion) {

            const movement = Math.min(scrollTop * 0.12, 75);
            const rotation = Math.min(scrollTop * 0.006, 5);

            heroFrame.style.setProperty(
                "--hero-shift",
                `${movement}px`
            );

            heroFrame.style.setProperty(
                "--hero-rotate-y",
                `${-5 + rotation}deg`
            );

            heroFrame.style.setProperty(
                "--hero-rotate-x",
                `${3 - rotation}deg`
            );

        }

        ticking = false;

    }


    /* 9. SCROLL PROGRESS BAR */

    const progress = document.createElement("div");

    progress.className = "scroll-progress";

    document.body.appendChild(progress);


    if (!reducedMotion) {

        window.addEventListener("scroll", () => {

            if (!ticking) {

                window.requestAnimationFrame(updateScroll);

                ticking = true;

            }

        }, { passive: true });

    }


    updateScroll();


    /* 10. IMAGE ERROR CHECK */

    document.querySelectorAll(
        ".project-image img, .hero-frame img, .profile-image img"
    ).forEach(image => {

        image.addEventListener("error", () => {

            console.warn("Image not found:", image.src);

        });

    });


    /* 11. CONSOLE MESSAGE */

    console.log(
        "%c SRIDHAR PORTFOLIO ",
        "background:#39c95a;color:#171717;padding:10px;font-weight:bold;"
    );

    console.log("Welcome to my creative portfolio!");

});
