const modal = document.getElementById("contactModal")
const openButtons = document.querySelectorAll(".header-btn, .contacts .main-btn");
const closeButton = document.getElementById("closeModal")
const contactForm = document.getElementById("contactForm")

openButtons.forEach(button => {button.addEventListener("click", () => {
    modal.style.display="flex";
});
});

closeButton.addEventListener("click", () => {modal.style.display="none";})
modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display="none";
    }
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Спасибо! Ваша заявка принята (демо-режим).");
    contactForm.reset();
    modal.style.display="none";
})
const animatedElements = document.querySelectorAll(
    ".section-heading, .service-card, .project-card, .about, .contacts"
);
animatedElements.forEach(element => {
    element.classList.add("reveal");
});
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});
animatedElements.forEach(element => {
    observer.observe(element);
});
