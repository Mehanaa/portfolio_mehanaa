// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Typing animation: edit these phrases to suit your interests.
const typingText = document.getElementById("typingText");
const phrases = ["Learning by building", "Exploring web development", "Growing with every project"];
let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeWords() {
  const currentPhrase = phrases[phraseIndex];
  typingText.textContent = currentPhrase.substring(0, letterIndex);

  if (!deleting && letterIndex < currentPhrase.length) {
    letterIndex++;
    setTimeout(typeWords, 85);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typeWords, 38);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typeWords, 850);
  }
}
typeWords();

// Reveal elements when they enter the screen.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

// Scroll progress and back-to-top button.
const progressBar = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
  backToTop.classList.toggle("visible", window.scrollY > 500);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Light/dark theme toggle. The selected theme stays active until the page is refreshed.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
});

// Basic client-side validation only. No message is sent to a server.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...contactForm.querySelectorAll("input, textarea")];
  let isValid = true;

  fields.forEach((field) => {
    field.classList.remove("invalid");
    if (!field.value.trim() || !field.checkValidity()) {
      field.classList.add("invalid");
      isValid = false;
    }
  });

  if (isValid) {
    formFeedback.textContent = "Looks good! This demo does not send messages. Connect a backend or form service to receive submissions.";
  } else {
    formFeedback.textContent = "Please complete every field and enter a valid email address.";
  }
});

// Update the copyright year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Placeholder project/certificate links are intentionally disabled until you add real URLs.
document.querySelectorAll(".placeholder-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      alert("Replace this placeholder with your real project or certificate link.");
    }
  });
});
