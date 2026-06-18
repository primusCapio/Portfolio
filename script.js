// =====================
// TYPED ROLE EFFECT
// =====================
const roles = [
  "Full Stack Developer",
  "Software Engineering Intern @ Google (soon)",
  "Problem Solver | DSA Enthusiast",
  "React + Node + TypeScript Dev",
];

let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById("typed-role");

function typeRole() {
  const current = roles[roleIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex--);
  } else {
    typedEl.textContent = current.substring(0, charIndex++);
  }
  let delay = isDeleting ? 40 : 80;
  if (!isDeleting && charIndex === current.length + 1) {
    delay = 2000; isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }
  setTimeout(typeRole, delay);
}
typeRole();

// =====================
// HAMBURGER MENU
// =====================
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));

// Close nav on link click (mobile)
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// =====================
// SCROLL REVEAL
// =====================
const revealEls = document.querySelectorAll(
  ".skill-card, .project-card, .cert-card, .contact-item, .contact-form, .section-title"
);
revealEls.forEach(el => el.classList.add("reveal"));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); } });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// =====================
// ACTIVE NAV HIGHLIGHT
// =====================
const sections = document.querySelectorAll("section[id]");
const navAnchor = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAnchor.forEach(a => {
    a.style.color = a.getAttribute("href") === `#${current}` ? "var(--accent)" : "";
  });
});

// =====================
// CONTACT FORM
// =====================
document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const btn = this.querySelector("button");
  btn.textContent = "✓ Message sent!";
  btn.style.borderColor = "var(--accent2)";
  btn.style.color = "var(--accent2)";
  setTimeout(() => {
    btn.textContent = "./send_message.sh";
    btn.style.borderColor = "";
    btn.style.color = "";
    this.reset();
  }, 3000);
});

// =====================
// NAVBAR SCROLL SHADOW
// =====================
window.addEventListener("scroll", () => {
  document.getElementById("navbar").style.boxShadow =
    window.scrollY > 50 ? "0 4px 30px rgba(0,0,0,0.4)" : "none";
});
