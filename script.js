const revealTargets = document.querySelectorAll(
  ".section-heading, .intro-copy, .photo-stack, .benefit-grid article, .day-photo, .day-content, .requirements, .flow article, .faq-list details, .cta-section > *"
);

revealTargets.forEach((target) => {
  const group = target.parentElement ? Array.from(target.parentElement.children) : [];
  const index = Math.max(group.indexOf(target), 0);
  target.classList.add("reveal");
  target.style.transitionDelay = `${Math.min(index * 70, 210)}ms`;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    rootMargin: "0px 0px -8% 0px",
    threshold: 0.08,
  }
);

revealTargets.forEach((target) => observer.observe(target));
