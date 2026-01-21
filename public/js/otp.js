//spinner loading 
function showLoading() {
    document.getElementById("loadingPopup").classList.remove("hidden");
    document.getElementById("loadingPopup").classList.add("flex");
}

function hideLoading() {
    document.getElementById("loadingPopup").classList.add("hidden");
    document.getElementById("loadingPopup").classList.remove("flex");
}

//otp popups
function openOtpPopup() {
    document.getElementById("otpPopup").classList.remove("hidden");
    document.getElementById("otpPopup").classList.add("flex");
    startOtpTimer();
}

function closeOtpPopup() {
    document.getElementById("otpPopup").classList.add("hidden");
    document.getElementById("otpPopup").classList.remove("flex");
}

//sign up success popup
function openSuccessPopup() {
    document.getElementById("successPopup").classList.remove("hidden");
    document.getElementById("successPopup").classList.add("flex");
}

function goToLogin() {
    window.location.href = "/login";
}

// Auto move OTP cursor
document.querySelectorAll(".otp-input").forEach((input, index, arr) => {
    input.addEventListener("input", () => {
        if (input.value && index < arr.length - 1) {
            arr[index + 1].focus();
        }
    });
});

//clear OTP
function clearOtpInputs() {
    const inputs = document.querySelectorAll(".otp-input");

    inputs.forEach(input => input.value = "");
    inputs[0].focus(); 
}


//timer and resend otp button
let otpTimerInterval;
let otpTimeLeft = 60;

function startOtpTimer() {
    otpTimeLeft = 60;
    updateOtpTimerUI();

    otpTimerInterval = setInterval(() => {
        otpTimeLeft--;

        updateOtpTimerUI();

        if (otpTimeLeft <= 0) {
            clearInterval(otpTimerInterval);
            expireOtp();
        }
    }, 1000);
}

function updateOtpTimerUI() {
    const timerEl = document.getElementById("otpTimer");
    timerEl.innerHTML = `OTP expires in <span class="font-bold">${otpTimeLeft}</span> seconds`;
}

function expireOtp() {
    clearOtpInputs();
    document.getElementById("verifyBtn").disabled = true;
    document.getElementById("otpTimeoutMsg").classList.remove("hidden");
    document.getElementById("resendOtpBtn").classList.remove("hidden");
}

async function resendOtp() {
    clearInterval(otpTimerInterval);
    clearOtpInputs();

    document.getElementById("verifyBtn").disabled = false;
    document.getElementById("otpTimeoutMsg").classList.add("hidden");
    document.getElementById("resendOtpBtn").classList.add("hidden");

    await sendOtpAndOpenPopup(); 
}

