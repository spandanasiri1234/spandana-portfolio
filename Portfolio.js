// ================= MOBILE MENU =================

function toggleMenu() {

    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");

}


// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        document
            .getElementById("navLinks")
            .classList.remove("active");

    });

});


// ================= CONTACT FORM =================

document
    .getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value;

        document.getElementById("successMessage").textContent =
            "Thank you, " + name +
            "! Your message has been received.";

        this.reset();

    });


// ================= CURRENT YEAR =================

document.getElementById("year").textContent =
    new Date().getFullYear();