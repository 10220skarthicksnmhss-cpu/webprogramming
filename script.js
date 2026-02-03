document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = nameVal();
    const regno = regVal();
    const dob = dobVal();
    const email = emailVal();
    const mobile = mobileVal();

    if (name && regno && dob && email && mobile) {
        alert("Student Registered Successfully");
        this.reset();
    }
});

function showError(msg) {
    document.getElementById("error").innerText = msg;
}

function nameVal() {
    const val = name.value.trim();
    if (val.length < 3) {
        showError("Name must be at least 3 characters");
        return false;
    }
    return true;
}

function regVal() {
    const val = regno.value.trim();
    if (!/^[A-Z0-9]{6,10}$/.test(val)) {
        showError("Invalid Register Number format");
        return false;
    }
    return true;
}

function dobVal() {
    const birthYear = new Date(dob.value).getFullYear();
    const age = new Date().getFullYear() - birthYear;
    if (age < 17) {
        showError("Student must be at least 17 years old");
        return false;
    }
    return true;
}

function emailVal() {
    if (!/^\S+@\S+\.\S+$/.test(email.value)) {
        showError("Invalid Email");
        return false;
    }
    return true;
}

function mobileVal() {
    if (!/^[6-9]\d{9}$/.test(mobile.value)) {
        showError("Invalid Indian Mobile Number");
        return false;
    }
    return true;
}
