/*
 * Author: Jared Hall
 * Purpose: This script opens and closes the hamburger menu on the mobile site
 * Last Updated: I don't remember
*/


// this script was a part of the original website submited for DGL-105. Nothing has been added or changed here for this project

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