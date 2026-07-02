// ===========================
// Mobile Menu
// ===========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// ===========================
// Sticky Header
// ===========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 8px 20px rgba(0,0,0,.15)";
    } else {
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,.08)";
    }

});

// ===========================
// Back To Top
// ===========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ===========================
// Counter Animation
// ===========================

const counters = document.querySelectorAll(".counter");

const speed = 80;

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.dataset.target;

        const count = +counter.innerText;

        const increment = Math.ceil(target / speed);

        if (count < target) {

            counter.innerText = count + increment;

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;

        }

    };

    updateCounter();

});

// ===========================
// Scroll Animation
// ===========================

const cards = document.querySelectorAll(
".service-card,.product-card,.why-card,.testimonial-card,.stat-box"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.2

});

cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    card.style.transition = ".6s";

    observer.observe(card);

});

// ===========================
// Contact Form
// ===========================

const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    alert("✅ Your message has been sent successfully.");

    form.reset();

});

// ===========================
// FAQ
// ===========================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    item.addEventListener("click", () => {

        const paragraph = item.querySelector("p");

        if (paragraph.style.display === "block") {

            paragraph.style.display = "none";

        } else {

            paragraph.style.display = "block";

        }

    });

});

// إخفاء الإجابات عند بداية الصفحة

faqItems.forEach(item => {

    item.querySelector("p").style.display = "none";

});

// ===========================
// Active Link
// ===========================

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", () => {

        links.forEach(item => item.classList.remove("active"));

        link.classList.add("active");

        navLinks.classList.remove("active");

    });

});