// Personalize these values before publishing.
const PROFILE = {
  credly: "", // e.g. https://www.credly.com/users/your-handle
  linkedin: "", // e.g. https://www.linkedin.com/in/your-profile
  github: "", // e.g. https://github.com/your-username
  email: "" // professional email address
};

const setExternalLink = (id, url, fallbackLabel) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (url) {
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  } else {
    el.href = "#";
    el.addEventListener("click", event => {
      event.preventDefault();
      alert(`Add your ${fallbackLabel} URL in script.js before publishing.`);
    });
  }
};
setExternalLink("credly-link", PROFILE.credly, "Credly profile");
setExternalLink("linkedin-link", PROFILE.linkedin, "LinkedIn");
setExternalLink("github-link", PROFILE.github, "GitHub");
if (PROFILE.email) document.getElementById("email-link").href = `mailto:${PROFILE.email}`;

document.getElementById("year").textContent = new Date().getFullYear();
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
