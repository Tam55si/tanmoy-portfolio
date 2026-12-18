// Public profile links used by the portfolio.
const PROFILE = {
  credly: "https://www.credly.com/users/tanmoy-si",
  linkedin: "https://www.linkedin.com/in/tanmoy-si-1a2329b4",
  github: "https://github.com/Tam55si",
  email: "tanmoy.si20@gmail.com"
};

const setExternalLink = (id, url) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.href = url;
  el.target = "_blank";
  el.rel = "noopener noreferrer";
};
setExternalLink("credly-link", PROFILE.credly);
setExternalLink("linkedin-link", PROFILE.linkedin);
setExternalLink("github-link", PROFILE.github);
const emailLink = document.getElementById("email-link");
if (emailLink) emailLink.href = `mailto:${PROFILE.email}`;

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
