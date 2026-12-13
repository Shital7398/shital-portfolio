<<<<<<< HEAD


/* ==================================
   1. MOBILE NAVIGATION
================================== */

const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector("#navbar");

menuIcon.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const icon = menuIcon.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");

});


// Close menu when clicking navigation links

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        const icon = menuIcon.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* ==================================
   2. TYPING ANIMATION
================================== */

const typingText = document.querySelector(".typing-text");

const words = [
    "SEO Executive",
    "Frontend Developer",
    "Digital Marketer",
    "IT Professional"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 110;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1300;

    }

    else if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


/* ==================================
   3. SCROLL REVEAL ANIMATION
================================== */

const revealElements = document.querySelectorAll(
    ".section-title, " +
    ".section-subtitle, " +
    ".about-container, " +
    ".skill-box, " +
    ".timeline-item, " +
    ".project-card, " +
    ".education-card, " +
    ".contact-container, " +
    ".additional-info"
);

const observer = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);

revealElements.forEach(element => {

    observer.observe(element);

});


/* ==================================
   4. ACTIVE NAVIGATION ON SCROLL
================================== */

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(".navbar a");

function updateActiveLink() {

    let current = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 160;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateActiveLink);

updateActiveLink();


/* ==================================
   5. CONTACT FORM
================================== */

// Your email address

const recipientEmail = "jaiswalshital530@gmail.com";

const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name =
        document.querySelector("#name").value.trim();

    const email =
        document.querySelector("#email").value.trim();

    const subject =
        document.querySelector("#subject").value.trim();

    const message =
        document.querySelector("#message").value.trim();


    // Check empty fields

    if (!name || !email || !subject || !message) {

        alert("Please fill in all fields.");

        return;

    }


    // Prepare email content

    const emailSubject =
        encodeURIComponent(subject);

    const emailBody =
        encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );


    // Open visitor's email application

    const mailtoLink =
        `mailto:${recipientEmail}?subject=${emailSubject}&body=${emailBody}`;

    window.location.href = mailtoLink;

});


/* ==================================
   6. BACK TO TOP
================================== */

const backToTop = document.querySelector(".footer a");

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ==================================
   7. CONSOLE MESSAGE
================================== */

console.log(
    "Welcome to Shital Jaiswal's Portfolio Website!"
);
=======


/* ==================================
   1. MOBILE NAVIGATION
================================== */

const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector("#navbar");

menuIcon.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const icon = menuIcon.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");

});


// Close menu when clicking navigation links

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        const icon = menuIcon.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* ==================================
   2. TYPING ANIMATION
================================== */

const typingText = document.querySelector(".typing-text");

const words = [
    "SEO Executive",
    "Frontend Developer",
    "Digital Marketer",
    "IT Professional"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 110;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1300;

    }

    else if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


/* ==================================
   3. SCROLL REVEAL ANIMATION
================================== */

const revealElements = document.querySelectorAll(
    ".section-title, " +
    ".section-subtitle, " +
    ".about-container, " +
    ".skill-box, " +
    ".timeline-item, " +
    ".project-card, " +
    ".education-card, " +
    ".contact-container, " +
    ".additional-info"
);

const observer = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);

revealElements.forEach(element => {

    observer.observe(element);

});


/* ==================================
   4. ACTIVE NAVIGATION ON SCROLL
================================== */

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(".navbar a");

function updateActiveLink() {

    let current = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 160;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateActiveLink);

updateActiveLink();


/* ==================================
   5. CONTACT FORM
================================== */

// Your email address

const recipientEmail = "jaiswalshital530@gmail.com";

const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name =
        document.querySelector("#name").value.trim();

    const email =
        document.querySelector("#email").value.trim();

    const subject =
        document.querySelector("#subject").value.trim();

    const message =
        document.querySelector("#message").value.trim();


    // Check empty fields

    if (!name || !email || !subject || !message) {

        alert("Please fill in all fields.");

        return;

    }


    // Prepare email content

    const emailSubject =
        encodeURIComponent(subject);

    const emailBody =
        encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );


    // Open visitor's email application

    const mailtoLink =
        `mailto:${recipientEmail}?subject=${emailSubject}&body=${emailBody}`;

    window.location.href = mailtoLink;

});


/* ==================================
   6. BACK TO TOP
================================== */

const backToTop = document.querySelector(".footer a");

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ==================================
   7. CONSOLE MESSAGE
================================== */

console.log(
    "Welcome to Shital Jaiswal's Portfolio Website!"
);
>>>>>>> 6a483f02f474acdff8523a4bb1cbfe60e3b1c348
