//signup validation
function validateSignupForm() {
    const firstName = document.getElementById("first-name").value.trim();
    const lastName = document.getElementById("last-name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    let isValid = true;
    clearErrors();

    if (firstName === "") {
        showError("firstNameError", "First name is required");
        isValid = false;
    }

    if (lastName === "") {
        showError("lastNameError", "Last name is required");
        isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError("emailError", "Enter a valid email");
        isValid = false;
    }

    const mobileRegex = /^[6-9]\d{9}$/;
    if (!mobileRegex.test(mobile)) {
        showError("mobileError", "Enter valid mobile number");
        isValid = false;
    }

    if (password.length < 8) {
        showError("passwordError", "Password must be 8 characters");
        isValid = false;
    }

    if (password !== confirmPassword) {
        showError("confirmPasswordError", "Passwords do not match");
        isValid = false;
    }

    return isValid;


}

function showError(id, message) {
    document.getElementById(id).textContent = message;
}

function clearErrors() {
    document.querySelectorAll(".error-text").forEach(err => err.textContent = "");
}

