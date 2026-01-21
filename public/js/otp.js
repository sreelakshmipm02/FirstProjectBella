//spinner loading 
function showLoading() {
    document.getElementById("loadingPopup").classList.remove("hidden");
    document.getElementById("loadingPopup").classList.add("flex");
}

function hideLoading() {
    document.getElementById("loadingPopup").classList.add("hidden");
    document.getElementById("loadingPopup").classList.remove("flex");
}

function openOtpPopup() {
    const popup = document.getElementById("otpPopup");
    const errorBox = document.getElementById("otpError");
    const timeoutMsg = document.getElementById("otpTimeoutMsg");
    const resendBtn = document.getElementById("resendOtpBtn");
    const verifyBtn = document.getElementById("verifyBtn");

    // reset UI state
    errorBox.classList.add("hidden");
    errorBox.innerText = "";

    timeoutMsg.classList.add("hidden");
    resendBtn.classList.remove("hidden");;
    verifyBtn.disabled = false;

    clearOtpInputs();   // clear previous OTP inputs

    popup.classList.remove("hidden");
    popup.classList.add("flex");

    startOtpTimer();   // restart timer
}


function closeOtpPopup() {
    const popup = document.getElementById("otpPopup");
    const errorBox = document.getElementById("otpError");

    errorBox.classList.add("hidden");
    errorBox.innerText = "";

    popup.classList.add("hidden");
    popup.classList.remove("flex");

    clearInterval(otpTimerInterval); // stop timer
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
    try {
        clearInterval(otpTimerInterval);   // stop old timer
        clearOtpInputs();                  // clear input boxes

        // Reset UI
        document.getElementById("verifyBtn").disabled = false;
        document.getElementById("otpTimeoutMsg").classList.add("hidden");

        const errorBox = document.getElementById("otpError");
        errorBox.classList.add("hidden");
        errorBox.innerText = "";

        // Show loading spinner
        showLoading();

        // Call backend again
        const email = document.getElementById("email").value.trim();

        const res = await fetch("/send-signup-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email })
        });

        const result = await res.json();
        hideLoading();

        if (result.success) {
            startOtpTimer();   // restart timer
            alert("New OTP sent to your email");
        } else {
            alert(result.message || "Failed to resend OTP");
        }

    } catch (error) {
        hideLoading();
        console.error(error);
        alert("Server error while resending OTP");
    }
}

