const hamburgerIcon = document.getElementById("hamburger-icon");
const navContainer = document.getElementById("nav-container");
const xIcon = document.getElementById("x-icon");
const navIsOpen = false;

function showNav() {
    xIcon.classList.remove("hidden");
    hamburgerIcon.classList.add("hidden");
    navContainer.classList.add("show-items");
}

function closeNav() {
    xIcon.classList.add("hidden");
    hamburgerIcon.classList.remove("hidden");
    navContainer.classList.remove("show-items");
}