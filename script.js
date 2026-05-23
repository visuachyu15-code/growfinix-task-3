const navbar = document.getElementById("navbar");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if(window.scrollY >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    links.forEach(link => {
        link.classList.remove("active");

        if(link.getAttribute("href") === `#${current}`){
            link.classList.add("active");
        }
    });

});

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});
const serviceButtons = document.querySelectorAll(".service-btn");

serviceButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        let message = "";

        if(index === 0){
            message = `
Web Design Services

• Modern website layouts
• User-friendly interfaces
• Creative visual design
• Smooth navigation systems
• Professional landing pages
• Color and typography styling
• Responsive page structure
• Interactive UI components
• Clean user experience
• Optimized design workflow
            `;
        }

        else if(index === 1){
            message = `
Frontend Development

• Responsive web applications
• HTML, CSS, JavaScript projects
• Dynamic user interactions
• Mobile-first development
• Smooth scrolling effects
• Animated UI components
• DOM manipulation
• Fast loading pages
• Reusable components
• Modern frontend practices
            `;
        }

        else if(index === 2){
            message = `
Responsive UI Design

• Mobile-friendly layouts
• Tablet optimization
• Flexible CSS grids
• Adaptive components
• Better accessibility
• Smooth responsiveness
• Cross-device compatibility
• Optimized user experience
• Modern screen adaptation
• Clean responsive structure
            `;
        }

        alert(message);

    });

});
const serviceButtons = document.querySelectorAll(".service-btn");

serviceButtons.forEach(button => {
    button.addEventListener("click", () => {
        alert("More service details coming soon!");
    });
});