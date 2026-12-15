// Reveal elements when they enter the screen
const revealElements = document.querySelectorAll(
  "section, .project, .event, .about-photo, .timeline article"
);

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15
  }
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
  observer.observe(element);
});
