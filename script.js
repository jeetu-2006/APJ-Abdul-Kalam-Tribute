
// ===== SELECT ELEMENTS =====

const navLinks = document.querySelectorAll(".navbar ul li a");
const sections = document.querySelectorAll("section");

// ===== SMOOTH SCROLLING =====

navLinks.forEach(link => {
    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");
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

// ===== ACTIVE NAVIGATION =====

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});

// ===== SCROLL REVEAL ANIMATION =====

const revealElements = document.querySelectorAll(
    ".about-text, .timeline-item, .achievement-card, .quote-section"
);

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});

console.log("Tribute Page Loaded Successfully!");
