// Get form
const form = document.getElementById("studentForm");

// Get inputs
const fullName = document.getElementById("name");
const regno = document.getElementById("regno");
const dob = document.getElementById("dob");
const email = document.getElementById("email");
const mobile = document.getElementById("mobile");
const error = document.getElementById("error");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    error.innerText = ""; // clear old errors

    if (
        nameVal() &&
        regVal() &&
        dobVal() &&
        emailVal() &&
        mobileVal()
    ) {
        alert("Student Registered Successfully");
        form.reset();
    }
});

function showError(msg) {
    error.innerText = msg;
}

// Name validation
function nameVal() {
    const val = fullName.value.trim();
    if (val.length < 3) {
        showError("Name must be at least 3 characters");
        return false;
    }
    return true;
}

// Register number
function regVal() {
    const val = regno.value.trim();
    if (!/^[A-Z0-9]{6,10}$/.test(val)) {
        showError("Invalid Register Number format");
        return false;
    }
    return true;
}

// DOB
function dobVal() {
    if (!dob.value) {
        showError("Please select Date of Birth");
        return false;
    }
    const birthYear = new Date(dob.value).getFullYear();
    const age = new Date().getFullYear() - birthYear;
    if (age < 17) {
        showError("Student must be at least 17 years old");
        return false;
    }
    return true;
}

// Email
function emailVal() {
    if (!/^\S+@\S+\.\S+$/.test(email.value)) {
        showError("Invalid Email");
        return false;
    }
    return true;
}

// Mobile
function mobileVal() {
    if (!/^[6-9]\d{9}$/.test(mobile.value)) {
        showError("Invalid Indian Mobile Number");
        return false;
    }
    return true;
}
