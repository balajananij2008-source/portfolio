
// 1. Typing animation

const words = [
    "Software Developer",
    "Cybersecurity Enthusiast",
    "Java Programmer",
    "Tech Explorer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {
    const currentWord = words[wordIndex];

    typing.textContent = currentWord.substring(0, charIndex);

    if (!deleting) {
        charIndex++;

        if (charIndex > currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }
    } else {
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();


// 2. Scroll reveal animation

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    revealElements.forEach(element => {
        const position = element.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// 3. Mouse glow effect

document.addEventListener("mousemove", function(event) {
    document.body.style.background = `
        radial-gradient(
            circle at ${event.clientX}px ${event.clientY}px,
            rgba(0, 100, 180, 0.12),
            #07111f 45%
        )
    `;
});
