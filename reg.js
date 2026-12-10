
// Get the registration form
let form = document.getElementById("registrationForm");

// Get the message area
let message = document.getElementById("message");


// Form submission event
form.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();


    // Get input values
    let name = document.querySelector(
        '[name="candidate_name"]'
    ).value.trim();

    let registerNumber = document.querySelector(
        '[name="register_number"]'
    ).value.trim();

    let email = document.querySelector(
        '[name="email"]'
    ).value.trim();

    let phone = document.querySelector(
        '[name="phone"]'
    ).value.trim();

    let math = Number(document.querySelector(
        '[name="subject1"]'
    ).value);

    let physics = Number(document.querySelector(
        '[name="subject2"]'
    ).value);

    let chemistry = Number(document.querySelector(
        '[name="subject3"]'
    ).value);

    let community = document.querySelector(
        '[name="community"]'
    ).value;


    // Check whether required fields are valid
    if (!form.checkValidity()) {

        form.reportValidity();
        return;

    }


    // Validate phone number
    let phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {

        message.style.color = "red";
        message.innerHTML =
            "Please enter a valid 10-digit phone number.";

        return;

    }


    // Validate subject marks
    if (
        math < 0 || math > 100 ||
        physics < 0 || physics > 100 ||
        chemistry < 0 || chemistry > 100
    ) {

        message.style.color = "red";
        message.innerHTML =
            "Marks must be between 0 and 100.";

        return;

    }


    // Registration success message
    message.style.color = "green";

    message.innerHTML =
        "Registration Successful! Welcome, " + name + "!";


    // Display details in console
    console.log("Student Name:", name);
    console.log("Register Number:", registerNumber);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("Math Marks:", math);
    console.log("Physics Marks:", physics);
    console.log("Chemistry Marks:", chemistry);
    console.log("Community:", community);

});
