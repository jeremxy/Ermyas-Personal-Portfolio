
// 1. Display a greeting based on the current time

const greetingElement = document.getElementById("greeting");

const currentHour = new Date().getHours();

if (currentHour < 12) {
    greetingElement.textContent = "Good morning! Welcome to my portfolio.";
} else if (currentHour < 18) {
    greetingElement.textContent = "Good afternoon! Welcome to my portfolio.";
} else {
    greetingElement.textContent = "Good evening! Welcome to my portfolio.";
}


// 2. Contact form validation

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const visitorName = document.getElementById("name").value.trim();
    const visitorEmail = document.getElementById("email").value.trim();
    const visitorMessage = document.getElementById("message").value.trim();

    if (visitorName === "" || visitorEmail === "" || visitorMessage === "") {

        formMessage.textContent = "Please complete all fields.";
        formMessage.style.color = "red";

    } else {

        formMessage.textContent = "Thank you, " + visitorName +
            "! Your message has been checked successfully.";
        formMessage.style.color = "green";

        contactForm.reset();
    }
});


// 3. Dark mode and light mode

const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }

});
