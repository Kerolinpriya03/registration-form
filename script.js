const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");

const submitBtn = document.getElementById("submitBtn");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");

const successMsg = document.getElementById("successMsg");
const togglePassword = document.getElementById("togglePassword");

function validateName() {
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required";
        return false;
    }
    nameError.textContent = "";
    return true;
}

function validateEmail() {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(emailInput.value)) {
        emailError.textContent = "Enter valid email";
        return false;
    }
    emailError.textContent = "";
    return true;
}

function validatePassword() {
    if (passwordInput.value.length < 6) {
        passwordError.textContent = "Minimum 6 characters";
        return false;
    }
    passwordError.textContent = "";
    return true;
}

function validateConfirmPassword() {
    if (confirmInput.value !== passwordInput.value || confirmInput.value === "") {
        confirmError.textContent = "Passwords do not match";
        return false;
    }
    confirmError.textContent = "";
    return true;
}

function checkForm() {
    const valid =
        validateName() &&
        validateEmail() &&
        validatePassword() &&
        validateConfirmPassword();

    submitBtn.disabled = !valid;

    if (valid) {
        submitBtn.classList.add("enabled");
    } else {
        submitBtn.classList.remove("enabled");
    }
}

nameInput.addEventListener("input", checkForm);
emailInput.addEventListener("input", checkForm);
passwordInput.addEventListener("input", checkForm);
confirmInput.addEventListener("input", checkForm);

/* Show / Hide Password */
togglePassword.addEventListener("click", () => {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }
});

/* Submit */
document.getElementById("regForm").addEventListener("submit", function (e) {
    e.preventDefault();

    successMsg.style.display = "block";

    this.reset();
    submitBtn.disabled = true;
    submitBtn.classList.remove("enabled");

    setTimeout(() => {
        successMsg.style.display = "none";
    }, 3000);
});
