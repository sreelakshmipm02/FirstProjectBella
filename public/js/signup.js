// form submit
const form = document.getElementById("signupForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (validateSignupForm()) {
        
        sendOtpAndOpenPopup();
    }
});

// otp send
async function sendOtpAndOpenPopup() {
    const data = {
        firstName: document.getElementById("first-name").value.trim(),
        lastName: document.getElementById("last-name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("mobile").value.trim(),
        password: document.getElementById("password").value
    };

    try {
        showLoading();
        const res = await fetch("/send-signup-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await res.json();
        hideLoading();

        if (result.success) {
            openOtpPopup();
        } else {
            alert(result.message || "Failed to send OTP");
        }

    } catch (error) {
        console.error(error);
        alert("Server error while sending OTP");
    }
}

// otp verification
async function verifyOtp() {
    const inputs = document.querySelectorAll(".otp-input");
    let otp = "";

    inputs.forEach(input => otp += input.value);

    const email = document.getElementById("email").value.trim();

    const res = await fetch("/verify-signup-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp })
    });

    const data = await res.json();

    if (data.success) {
        document.getElementById("otpError").classList.add("hidden");
        closeOtpPopup();
        openSuccessPopup();
    }
    else {
        const errorBox = document.getElementById("otpError");
        errorBox.innerText = "Invalid OTP. Please try again.";
        errorBox.classList.remove("hidden");

        clearOtpInputs();
    }
}
