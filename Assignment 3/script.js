const output = document.getElementById("output");

// Submit Feedback
function submitFeedback() {

    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("courseError").innerHTML = "";
    document.getElementById("feedbackError").innerHTML = "";

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const course = document.getElementById("course").value;
    const feedback = document.getElementById("feedback").value.trim();

    let valid = true;

    if (name.length < 3) {
        document.getElementById("nameError").innerHTML = "Name must contain at least 3 characters.";
        valid = false;
    }

    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!pattern.test(email)) {
        document.getElementById("emailError").innerHTML = "Enter a valid email.";
        valid = false;
    }

    if (course == "") {
        document.getElementById("courseError").innerHTML = "Please select a course.";
        valid = false;
    }

    if (feedback == "") {
        document.getElementById("feedbackError").innerHTML = "Please enter feedback.";
        valid = false;
    }

    if (!valid)
        return;

    // Local Storage
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("course", course);
    localStorage.setItem("feedback", feedback);

    // Session Storage
    sessionStorage.setItem("currentUser", name);

    document.getElementById("sessionUser").innerHTML =
        "Current Session User: " + name;

    output.innerHTML =
        "<b>Name:</b> " + name +
        "<br><br><b>Email:</b> " + email +
        "<br><br><b>Course:</b> " + course +
        "<br><br><b>Feedback:</b> " + feedback;
}

// Delete Stored Data
function deleteData() {

    localStorage.clear();
    sessionStorage.clear();

    document.getElementById("sessionUser").innerHTML =
        "Current Session User:";

    output.innerHTML = "No feedback stored.";

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("course").value = "";
    document.getElementById("feedback").value = "";

    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("courseError").innerHTML = "";
    document.getElementById("feedbackError").innerHTML = "";
}