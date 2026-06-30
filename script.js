const heroBtn = document.getElementById("heroBtn");

heroBtn.addEventListener("click", () => {
    alert("Thank you for visiting our website!.");
});
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    alert("Thank you for subscribing!");

    form.reset();
});
console.log("Website Loaded");