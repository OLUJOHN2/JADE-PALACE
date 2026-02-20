// 1. Auto Update Footer Year

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// 2. Automatically Highlight Current Page in Nav 
const navLinks = document.querySelectorAll("nav a");
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }
});

// 3. Contact Form Submission Message
const form = document.querySelector(".contact-form form");

if (form) {
    form.addEventListener("submit", function (e){
        e.preventDefault();

        alert("Thank you for contacting Jade Palace! We will get to you shortly")

        form.requestFullscreen();
    });
}

// 4. Fade In Animation On Scroll
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries =>{
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

sections.forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
});