            document.getElementById("year").textContent =
            new Date().getFullYear();

        // Reveal cards and sections when scrolling
        const revealItems = document.querySelectorAll(".reveal");

        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            }, {threshold: 0.12});

            revealItems.forEach((item) => observer.observe(item));
        } else {
            revealItems.forEach((item) => item.classList.add("visible"));
        }
   
        const skillStage = document.querySelector(".skill-fan-stage");
        const skillCards = document.querySelectorAll(".skill-fan-card");

        let currentSkill = 0;
        let autoRotate;

        // Show selected skill
        function showSkill(index) {
            skillCards.forEach(card => card.classList.remove("active"));

            currentSkill = index;
            skillCards[currentSkill].classList.add("active");
            skillStage.classList.add("has-active");
        }

        // Automatically move to next skill
        function startAutoRotate() {
            clearInterval(autoRotate);

            autoRotate = setInterval(() => {
                currentSkill = (currentSkill + 1) % skillCards.length;
                showSkill(currentSkill);
            }, 2500);
        }

        // Pause automatic rotation
        function stopAutoRotate() {
            clearInterval(autoRotate);
        }

        // Initial skill
        showSkill(0);
        startAutoRotate();

        // Hover and touch interaction
        skillCards.forEach((card, index) => {

            card.setAttribute("tabindex", "0");

            card.addEventListener("mouseenter", () => {
                stopAutoRotate();
                showSkill(index);
            });

            card.addEventListener("focus", () => {
                stopAutoRotate();
                showSkill(index);
            });

            card.addEventListener("click", () => {
                stopAutoRotate();
                showSkill(index);
            });
        });

        // Resume when mouse leaves
        skillStage.addEventListener("mouseleave", () => {
            startAutoRotate();
        });

        // Resume when focus leaves
        skillStage.addEventListener("focusout", (event) => {
            if (!skillStage.contains(event.relatedTarget)) {
                startAutoRotate();
            }
        });

        // PROJECT CARD CLICK - OPEN / CLOSE

        document.addEventListener("DOMContentLoaded", () => {

            const cards = document.querySelectorAll(".project-stack-card");

            cards.forEach(card => {

                const closeBtn = card.querySelector(".project-close");

                // Click anywhere on the card to open
                card.addEventListener("click", () => {

                    if (card.classList.contains("is-open")) {
                        return;
                    }

                    cards.forEach(item => {
                        item.classList.remove("is-open");
                    });

                    card.classList.add("is-open");

                });

                // Close button
                closeBtn.addEventListener("click", (event) => {

                    event.stopPropagation();
                    card.classList.remove("is-open");

                });

            });

        });
    