
/* =====================================
   ANGELA MCPETERS - DEVELOPER PORTFOLIO
   JavaScript Functionality
===================================== */

// 1. Update Copyright Year Automatically

const footer = document.querySelector("footer");

if (footer) {
    const year = new Date().getFullYear();

    footer.innerHTML = `
        <p>&copy; ${year} Angela McPeters.
        All rights reserved.</p>
    `;
}


// 2. Smooth Scrolling for Navigation

const navigationLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
);

navigationLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});


// 3. Reveal Sections When Scrolling

const sections = document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.10
        }
    );

    sections.forEach(section => {
        section.classList.add("reveal");
        observer.observe(section);
    });

}


// 4. Display a Console Welcome Message

console.log(
    "Welcome to Angela McPeters' Software Developer Portfolio!"
);
