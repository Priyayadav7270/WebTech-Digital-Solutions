
// Contact Form Functionality

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get Form Values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    // Check Empty Fields
    if (name === "" || email === "" || phone === "" || message === "") {
        alert("Please fill all the fields!");
        return;
    }

    // Check Phone Number
    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number!");
        return;
    }

    // Success Message
    alert("Thank you " + name + "! Your form has been submitted successfully.");

    // Clear Form
    contactForm.reset();

});
