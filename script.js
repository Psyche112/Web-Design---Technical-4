// Hero button
const heroBtn = document.getElementById("heroBtn");

heroBtn.addEventListener("click", () => {
    alert("Thank you for visiting our website!.");
});

// Contact form
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    alert("Thank you for subscribing!");

    form.reset();
});

// Console message
console.log("Website Loaded");