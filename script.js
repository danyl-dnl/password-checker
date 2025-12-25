function checkStrength() {
    const password = document.getElementById("password").value;
    const strengthText = document.getElementById("strength-text");

    let strength = 0;

    // Rule elements
    const lengthRule = document.getElementById("length");
    const upperRule = document.getElementById("uppercase");
    const lowerRule = document.getElementById("lowercase");
    const numberRule = document.getElementById("number");
    const specialRule = document.getElementById("special");

    // Length check
    if (password.length >= 8) {
        strength++;
        lengthRule.classList.add("valid");
    } else {
        lengthRule.classList.remove("valid");
    }

    // Uppercase check
    if (/[A-Z]/.test(password)) {
        strength++;
        upperRule.classList.add("valid");
    } else {
        upperRule.classList.remove("valid");
    }

    // Lowercase check
    if (/[a-z]/.test(password)) {
        strength++;
        lowerRule.classList.add("valid");
    } else {
        lowerRule.classList.remove("valid");
    }

    // Number check
    if (/[0-9]/.test(password)) {
        strength++;
        numberRule.classList.add("valid");
    } else {
        numberRule.classList.remove("valid");
    }

    // Special character check
    if (/[^A-Za-z0-9]/.test(password)) {
        strength++;
        specialRule.classList.add("valid");
    } else {
        specialRule.classList.remove("valid");
    }

    // Strength result
    if (strength <= 2) {
        strengthText.textContent = "Strength: Weak";
        strengthText.style.color = "red";
    } else if (strength <= 4) {
        strengthText.textContent = "Strength: Medium";
        strengthText.style.color = "orange";
    } else {
        strengthText.textContent = "Strength: Strong";
        strengthText.style.color = "green";
    }
}
