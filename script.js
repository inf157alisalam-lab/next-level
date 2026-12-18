const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
menuToggle.addEventListener("click", function () {
navLinks.classList.toggle("show");
});
}
const yearElement = document.getElementById("year");
if (yearElement) {
yearElement.textContent = new Date().getFullYear();
}
const contactForm = document.getElementById("contactForm");
if (contactForm) {
contactForm.addEventListener("submit", function (event) {
event.preventDefault();
const name = document.getElementById("name").value.trim();
const formMessage = document.getElementById("formMessage");
if (name.length === 0) {
formMessage.textContent = "Please enter your name.";
return;
}
formMessage.textContent = "Thank you! Your message has been prepared.";
contactForm.reset();
});
}