

// 1. HOME PAGE BACKGROUND SLIDESHOW-Hint from YouTube tutorials and some guide from AI

const images = [
    "images/students.jpg",
    "images/STAHIZA GATE.jpg",
    "images/computer lab.png",
    "images/Badge.jpg"
];

let currentSlide = 0;

let bg1 = document.getElementById("bg1");
let bg2 = document.getElementById("bg2");

bg1.style.backgroundImage = `url("${images[0]}")`;

function showSlide(index) {

    currentSlide = index;

    bg2.style.backgroundImage = `url("${images[currentSlide]}")`;

    bg2.classList.add("active");
    bg1.classList.remove("active");

    // Exchange the two background elements
    let temp = bg1;
    bg1 = bg2;
    bg2 = temp;

    // Change the active dot
    document.querySelectorAll(".dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
    });
}

// Automatically change images 

setInterval(function() {

    currentSlide = (currentSlide + 1) % images.length;

    showSlide(currentSlide);

}, 3000);



// 2. NAVIGATION MENU

function toggleMenu() {

    let menu = document.getElementById("navLinks");

    menu.classList.toggle("show");

}

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function() {

        document.getElementById("navLinks")
            .classList.remove("show");

    });

});


// 3. ADMISSION FORM

let admissionForm = document.getElementById("applicationForm");

admissionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let student = document.getElementById("studentName").value.trim();

    let guardian = document.getElementById("guardianName").value.trim();

    let phone = document.getElementById("phone").value.trim();

    let email = document.getElementById("email").value.trim();

    let studentClass = document.getElementById("classApplying").value;

    let message = document.getElementById("applicationMessage");

    if (student === "" || guardian === "" ||
        phone === "" || email === "" || studentClass === "") {

        message.style.color = "red";
        message.textContent = "Please fill in all required fields.";

    } else {

        message.style.color = "green";

        message.textContent =
            "Application successful!";

        admissionForm.reset();

    }

});



// 4. CONTACT FORM

let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("contactName").value.trim();

    let email = document.getElementById("contactEmail").value.trim();

    let subject = document.getElementById("contactSubject").value.trim();

    let message = document.getElementById("contactMessage").value.trim();

    let response = document.getElementById("contactResponse");

    if (name === "" || email === "" ||
        subject === "" || message === "") {

        response.style.color = "red";
        response.textContent = "Please fill in all fields.";

    } else {

        response.style.color = "green";

        response.textContent =
            "Message sent successfully!";

        contactForm.reset();

    }

});







