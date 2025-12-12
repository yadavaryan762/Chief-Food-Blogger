const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute("href"));
        section.scrollIntoView({ behavior: "smooth" });

        navLinks.classList.remove("active");
    });
});


const tiltCards = document.querySelectorAll(".tilt-card");

tiltCards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const tiltX = (y - rect.height / 2) / 15;
        const tiltY = (rect.width / 2 - x) / 15;

        card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.05)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    });
});

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});
const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("🎉 Your message has been sent successfully!");
    contactForm.reset();
});


const floatingFoods = document.querySelectorAll(".floating");

window.addEventListener("mousemove", (e) => {
    floatingFoods.forEach((img, index) => {
        let speed = (index + 1) * 0.015;
        img.style.transform = `translate(${e.clientX * speed}px, ${e.clientY * speed}px)`;
    });
});


const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach((el) => {
        const boxTop = el.getBoundingClientRect().top;

        if (boxTop < triggerBottom) {
            el.classList.add("show");
        } else {
            el.classList.remove("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
