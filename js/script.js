
// ========================================
// 1. SELECT HTML ELEMENTS
// ========================================

const rootElement = document.documentElement;

const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themeLabel = document.querySelector(".theme-label");


// ========================================
// 2. LIGHT AND DARK THEME
// ========================================

// Get the previously saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

// Apply the saved theme
if (savedTheme === "dark" || savedTheme === "light") {
    rootElement.setAttribute("data-theme", savedTheme);
}

// Update the theme button
function updateThemeButton(theme) {

    if (!themeToggle) return;

    if (theme === "dark") {

        if (themeIcon) themeIcon.textContent = "☀";
        if (themeLabel) themeLabel.textContent = "Light mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light theme"
        );

    } else {

        if (themeIcon) themeIcon.textContent = "☾";
        if (themeLabel) themeLabel.textContent = "Dark mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark theme"
        );
    }
}

// Display the correct theme button on page load
updateThemeButton(
    rootElement.getAttribute("data-theme") || "light"
);

// Add click event to theme button
if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        const currentTheme =
            rootElement.getAttribute("data-theme") || "light";

        const newTheme =
            currentTheme === "light" ? "dark" : "light";

        rootElement.setAttribute("data-theme", newTheme);

        // Save the selected theme
        localStorage.setItem("portfolio-theme", newTheme);

        updateThemeButton(newTheme);

    });

}



const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });

} else {

    // Display elements if the browser does not support IntersectionObserver
    revealElements.forEach(function (element) {
        element.classList.add("is-visible");
    });

}


const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const subject = document.querySelector("#subject").value.trim();
        const message = document.querySelector("#message").value.trim();

        if (!name || !email || !subject || !message) {

            alert("Please fill in all the fields.");
            return;

        }

        const recipient = "anikapatrick13015@gmail.com";

        const emailSubject = encodeURIComponent(subject);

        const emailBody = encodeURIComponent(
            "Hello Anika,\n\n" +
            message +
            "\n\nRegards,\n" +
            name +
            "\nEmail: " +
            email
        );

        const mailtoLink =
            `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

        
        window.location.href = mailtoLink;

    });

}


console.log("Anika's portfolio loaded successfully!");
