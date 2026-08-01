//==============================
// EmailJS Initialization
//==============================

emailjs.init("hJY2DeMHuFV4__uLG");

//==============================
// Get Form Elements
//==============================

const contactForm = document.getElementById("contact-form");

const submitButton = contactForm.querySelector("button");

const popup = document.getElementById("popup-message");
const popupText = document.getElementById("popup-text");

function showPopup(message, success = true) {

    popupText.innerHTML = message;

    if (success) {
        popup.style.borderLeft = "5px solid #d8e15f";
    } else {
        popup.style.borderLeft = "5px solid #ff4d4d";
    }

    popup.classList.add("show");

    setTimeout(() => {
        popup.classList.remove("show");
    }, 3000);
}
//==============================
// Submit Contact Form
//==============================

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    submitButton.disabled = true;

    submitButton.innerHTML =
        '<i class="fas fa-spinner fa-spin"></i> Sending...';

    emailjs.sendForm(

        "service_sglgk2w",

        "template_1bdh57o",

        "#contact-form"

    )
            .then(function () {

           showPopup("✅ Message Sent Successfully!");

            contactForm.reset();

            submitButton.disabled = false;

            submitButton.innerHTML =
                '<i class="fas fa-paper-plane"></i> Send Message';

        })

        .catch(function (error) {

          showPopup("❌ Failed to Send Message!", false);

            console.log(error);

            submitButton.disabled = false;

            submitButton.innerHTML =
                '<i class="fas fa-paper-plane"></i> Send Message';

        });

});