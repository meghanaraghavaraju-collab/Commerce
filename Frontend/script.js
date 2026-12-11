document.addEventListener("DOMContentLoaded", () => {
    const hearts = document.querySelectorAll(".heart");

    hearts.forEach((heart) => {
        heart.addEventListener("click", () => {
            heart.classList.toggle("active");
            heart.textContent = heart.classList.contains("active") ? "♥" : "♡";
        });
    });

    const shopButtons = document.querySelectorAll(
        ".hero-content button, .category-card"
    );

    shopButtons.forEach((button) => {
        button.addEventListener("click", (event) => {
            event.preventDefault();

            const productsSection = document.querySelector(".products-section");

            if (productsSection) {
                productsSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    const viewAll = document.querySelector(".section-heading a");

    if (viewAll) {
        viewAll.addEventListener("click", (event) => {
            event.preventDefault();

            document.querySelector(".product-grid").scrollIntoView({
                behavior: "smooth"
            });
        });
    }

    const navLinks = document.querySelectorAll(".navbar nav a");

    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();

            const text = link.textContent.trim().toLowerCase();

            if (text === "new in") {
                document.querySelector(".products-section").scrollIntoView({
                    behavior: "smooth"
                });
            } else if (text === "women" || text === "men" || text === "bags" || text === "shoes" || text === "accessories" || text === "sale") {
                document.querySelector(".categories").scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });
});