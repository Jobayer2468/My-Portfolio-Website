const typedTextSpan = document.querySelector('.text-animation');
const textToType = 'Web Developer';

let charIndex = 0;
let typingSpeed = 150;
let erasingSpeed = 100;
let newTextDelay = 2000;

function typeText() {
    if (!typedTextSpan) {
        console.error("Error: .text-animation element not found for typing animation.");
        return;
    }
    
    if (charIndex < textToType.length) {
        typedTextSpan.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeText, typingSpeed);

    } else {
        setTimeout(eraseText, newTextDelay);
    }
}

function eraseText() {
    if (!typedTextSpan) {
        console.error("Error: .text-animation element not found for erasing animation.");
        return;
    }
    
    if (charIndex > 0) {
        typedTextSpan.textContent = textToType.substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseText, erasingSpeed);

    } else {
        setTimeout(typeText, typingSpeed);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('header nav a');

    if (typedTextSpan) {
        typeText();
    }

    window.onscroll = () => {
        const header = document.querySelector('header');
        if (header) {
            if (window.scrollY > 0) {
                header.classList.add('sticky');

            } else {
                header.classList.remove('sticky');
            }
        }

        if (sections && sections.lenght > 0) {
            sections.forEach(sec => {
                let top = window.scrollY;
                let offset = sec.offsetTop - 150;
                let height = sec.offsetHeight;
                let id = sec.getAttribute('id');

                if (top >= offset && top < offset + height) {
                    navLinks.forEach(links => {
                        links.classList.remove('active');
                    });

                    const currentNavLink = document.querySelector('header nav a[href*=' + id + ']');
                    if (currentNavLink) {
                        currentNavLink.classList.add('active');
                    }
                }
            });
        }
    };
});