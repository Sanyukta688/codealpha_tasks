
function toggleMenu() {

    // Select navigation links
    let navLinks = document.getElementById("navLinks");

    // Show or hide menu
    navLinks.classList.toggle("show");
}

// Close menu after clicking a navigation link
let links = document.querySelectorAll("#navLinks a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        document.getElementById("navLinks")
            .classList.remove("show");

    });

});
