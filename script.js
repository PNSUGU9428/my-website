// Typing effect
const text = "I am Sumit Gupta.";
const para = document.querySelector("main p");

let index = 0;
para.textContent = "";

function typeEffect() {
    if (index < text.length) {
        para.textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 80);
    }
}

window.onload = typeEffect;


// Search interaction
const input = document.querySelector("input");

input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        let query = input.value.trim();

        if (query !== "") {
            alert("Searching for: " + query);
        } else {
            alert("Please enter something to search!");
        }
    }
});


// Navbar hover glow effect
const links = document.querySelectorAll("header ul li a");

links.forEach(link => {
    link.addEventListener("mouseover", () => {
        link.style.textShadow = "0 0 10px red";
    });

    link.addEventListener("mouseout", () => {
        link.style.textShadow = "none";
    });
});


// Image pulse animation
const logo = document.querySelector("main img");

setInterval(() => {
    logo.style.transform = "scale(1.1)";
    setTimeout(() => {
        logo.style.transform = "scale(1)";
    }, 300);
}, 2000);