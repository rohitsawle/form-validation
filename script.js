// Error message elements
let nameError = document.getElementById("name-error");
let phoneError = document.getElementById("phone-error");
let emailError = document.getElementById("email-error");
let messageError = document.getElementById("message-error");
let submitError = document.getElementById("submit-error");

// Validate Name
function validateName() {
    let name = document.getElementById("contact-name").value.trim();

    if (name.length === 0) {
        nameError.innerHTML = "Name is required";
        return false;
    }

    // Allow alphabets and spaces only
    if (!/^[A-Za-z ]+$/.test(name)) {
        nameError.innerHTML = "Only alphabets allowed";
        return false;
    }

    // Must contain at least 2 words
    if (name.split(" ").length < 2) {
        nameError.innerHTML = "Please enter full name";
        return false;
    }

    nameError.innerHTML = "✔ Valid";
    nameError.style.color = "green";
    return true;
}

// Validate Phone
function validatePhone() {
    let phone = document.getElementById("contact-phone").value.trim();

    if (phone.length === 0) {
        phoneError.innerHTML = "Phone number is required";
        return false;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        phoneError.innerHTML = "Enter a valid 10-digit number";
        return false;
    }

    phoneError.innerHTML = "✔ Valid";
    phoneError.style.color = "green";
    return true;
}

// Validate Email
function validateEmail() {
    let email = document.getElementById("contact-email").value.trim();

    if (email.length === 0) {
        emailError.innerHTML = "Email is required";
        return false;
    }

    // Standard email pattern
    if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) {
        emailError.innerHTML = "Email is invalid";
        return false;
    }

    emailError.innerHTML = "✔ Valid";
    emailError.style.color = "green";
    return true;
}

// Validate Message
function validateMessage() {
    let message = document.getElementById("contact-message").value.trim();

    if (message.length < 30) {
        let left = 30 - message.length;
        messageError.innerHTML = `${left} more characters required`;
        return false;
    }

    messageError.innerHTML = "✔ Valid";
    messageError.style.color = "green";
    return true;
}

// Validate Entire Form Before Submit
function validateForm() {
    if (!validateName() || !validatePhone() || !validateEmail() || !validateMessage()) {
        submitError.style.display = "block";
        submitError.innerHTML = "Please fix the errors above to submit";
        setTimeout(() => {
            submitError.style.display = "none";
        }, 3000);
        return false;
    }
    return true; // form is valid
}
