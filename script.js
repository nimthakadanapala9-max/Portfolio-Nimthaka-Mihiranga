/* ==============================
   MOBILE NAVIGATION
============================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

  navLinks.classList.toggle("show");

  const isOpen = navLinks.classList.contains("show");

  menuToggle.setAttribute("aria-expanded", isOpen);

});


/* CLOSE MENU AFTER CLICKING A LINK */

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach((link) => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");

  });

});


/* ==============================
   CURRENT YEAR
============================== */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* ==============================
   SCROLL REVEAL ANIMATION
============================== */

const revealElements = document.querySelectorAll(
  ".skill-card, .project-card, .education-card, .experience-card, .cv-content, .about-highlight"
);

revealElements.forEach((element) => {

  element.classList.add("reveal");

});


const revealObserver = new IntersectionObserver(

  (entries, observer) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  },

  {
    threshold: 0.12
  }

);


revealElements.forEach((element) => {

  revealObserver.observe(element);

});


/* ==============================
   ACTIVE NAVIGATION LINK
============================== */

const sections = document.querySelectorAll("main section[id]");

const navItems = document.querySelectorAll(".nav-link");


const activeObserver = new IntersectionObserver(

  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        const currentId = entry.target.getAttribute("id");

        navItems.forEach((link) => {

          link.classList.remove("active");

          if (link.getAttribute("href") === `#${currentId}`) {

            link.classList.add("active");

          }

        });

      }

    });

  },

  {
    rootMargin: "-35% 0px -55% 0px"
  }

);


sections.forEach((section) => {

  activeObserver.observe(section);

});