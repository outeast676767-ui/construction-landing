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