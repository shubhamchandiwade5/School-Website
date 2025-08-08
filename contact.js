document.addEventListener("DOMContentLoaded", function () {
    const tabs = document.querySelectorAll(".top-tabs span");
    const contactForm = document.getElementById("contact-form");
    const admissionForm = document.getElementById("admission-form");
    const daycareForm = document.getElementById("daycare-form");
    const formLocationSection = document.querySelector(".form-location-section");
    const allButtons = document.querySelectorAll(".form-section button");

    const messageBox = document.getElementById("customMessageBox");
    const messageBoxText = document.getElementById("messageBoxText");
    const closeButton = document.querySelector(".message-box .close-button");

    // Function to show custom message box
    function showMessageBox(message) {
        messageBoxText.textContent = message;
        messageBox.classList.add("show");
    }

    // Function to hide custom message box
    function hideMessageBox() {
        messageBox.classList.remove("show");
    }

    // Close button event listener
    closeButton.addEventListener("click", hideMessageBox);

    // Close message box if clicked outside content
    window.addEventListener("click", function(event) {
        if (event.target == messageBox) {
            hideMessageBox();
        }
    });

    function showForm(selectedTab) {
        // Hide all forms
        contactForm.classList.remove("active");
        admissionForm.classList.remove("active");
        daycareForm.classList.remove("active");

        // Show selected form
        if (selectedTab === "contact") contactForm.classList.add("active");
        if (selectedTab === "admission") admissionForm.classList.add("active");
        if (selectedTab === "daycare") daycareForm.classList.add("active");

        // Change background color (only color, image is static in CSS)
        if (selectedTab === "contact") {
            formLocationSection.style.backgroundColor = "#3cb043"; // Green
        } else if (selectedTab === "admission") {
            formLocationSection.style.backgroundColor = "#007bff"; // Blue
        } else if (selectedTab === "daycare") {
            formLocationSection.style.backgroundColor = "#dc3545"; // Red
        }

        // Reset all button colors
        allButtons.forEach(btn => {
            btn.classList.remove("btn-green", "btn-blue", "btn-red");
        });

        // Add color class to button of active form
        const activeFormButton = document.querySelector(".form-section.active button");
        if (activeFormButton) {
            if (selectedTab === "contact") activeFormButton.classList.add("btn-green");
            if (selectedTab === "admission") activeFormButton.classList.add("btn-blue");
            if (selectedTab === "daycare") activeFormButton.classList.add("btn-red");
        }
    }

    tabs.forEach(tab => {
        tab.addEventListener("click", function () {
            tabs.forEach(t => t.classList.remove("active"));
            this.classList.add("active");
            showForm(this.id.replace("-tab", ""));
        });
    });

    // Form submission handling (modified to use custom message box)
    const forms = document.querySelectorAll(".form-container form");

    forms.forEach(form => {
        form.addEventListener("submit", function (e) {
            e.preventDefault(); // Prevent page reload

            const formData = new FormData(form);

            fetch(form.action, {
                method: "POST",
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showMessageBox(data.message);
                    form.reset();
                    if (typeof grecaptcha !== 'undefined' && grecaptcha.getResponse() !== "") {
                        grecaptcha.reset();
                    }
                } else {
                    showMessageBox(data.message || "Something went wrong. Please try again.");
                }
            })
            .catch(error => {
                console.error("Error:", error);
                showMessageBox("There was an error submitting the form.");
            });
        });
    });

    // Initialize default form (Contact Us)
    showForm("contact");
});

// This function is for the mobile menu toggle from home.js, ensure it's available
function toggleMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('show');
    }
}