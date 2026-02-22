// Typing Effect in Hero Section
const typewriterText = ["Full-Stack Developer", "Machine Learning Enthusiast", "Algorithm Optimizer"];
let typeIndex = 0;
let charIndex = 0;
const speed = 100;
const eraseSpeed = 50;
const delayBetween = 2000;
const typeElement = document.querySelector(".type-text");

function typeWriter() {
    if (charIndex < typewriterText[typeIndex].length) {
        typeElement.textContent += typewriterText[typeIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, speed);
    } else {
        setTimeout(eraseText, delayBetween);
    }
}

function eraseText() {
    if (charIndex > 0) {
        typeElement.textContent = typewriterText[typeIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseText, eraseSpeed);
    } else {
        typeIndex = (typeIndex + 1) % typewriterText.length;
        setTimeout(typeWriter, 500);
    }
}

// Start typing effect on load
document.addEventListener("DOMContentLoaded", () => {
    if (typeElement) {
        setTimeout(typeWriter, 1000);
    }
});

// Mobile Navigation Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-links");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
        
        // Custom animation for hamburger bars
        const bars = hamburger.querySelectorAll(".bar");
        if (hamburger.classList.contains("active")) {
            bars[0].style.transform = "rotate(45deg) translate(5px, 5px)";
            bars[1].style.opacity = "0";
            bars[2].style.transform = "rotate(-45deg) translate(5px, -6px)";
        } else {
            bars[0].style.transform = "none";
            bars[1].style.opacity = "1";
            bars[2].style.transform = "none";
        }
    });

    // Close menu when clicking a link
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
            const bars = hamburger.querySelectorAll(".bar");
            bars[0].style.transform = "none";
            bars[1].style.opacity = "1";
            bars[2].style.transform = "none";
        });
    });
}

// Scroll Animations (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            // Optional: stop observing once animation has triggered
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll(".fade-up").forEach(el => {
    observer.observe(el);
});

// Navbar Scroll Effect
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        navbar.style.background = "rgba(10, 10, 15, 0.8)";
        navbar.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.5)";
        navbar.style.backdropFilter = "blur(20px)";
        navbar.style.border = "1px solid rgba(255, 255, 255, 0.1)";
    } else {
        navbar.style.background = "rgba(255, 255, 255, 0.03)";
        navbar.style.boxShadow = "0 8px 32px 0 rgba(0, 0, 0, 0.3)";
    }
});
