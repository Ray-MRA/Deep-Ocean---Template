const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");
const navigationLinks = document.querySelectorAll(".nav-link, .nav-contact");

function closeMenu() {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Buka menu navigasi");
  navigation.classList.remove("is-open");
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Buka menu navigasi" : "Tutup menu navigasi");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigationLinks.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealElements = document.querySelectorAll(".reveal");

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealElements.forEach((element) => revealObserver.observe(element));
}

const bubbleField = document.querySelector(".bubble-field");
if (bubbleField && !reducedMotion) {
  for (let index = 0; index < 18; index += 1) {
    const bubble = document.createElement("span");
    bubble.className = "bubble";
    bubble.style.left = `${8 + Math.random() * 84}%`;
    bubble.style.setProperty("--size", `${3 + Math.random() * 7}px`);
    bubble.style.setProperty("--duration", `${7 + Math.random() * 9}s`);
    bubble.style.setProperty("--delay", `${-Math.random() * 14}s`);
    bubble.style.setProperty("--drift", `${Math.round(Math.random() * 70 - 35)}px`);
    bubbleField.append(bubble);
  }
}

const sectionLinks = new Map(
  [...document.querySelectorAll(".nav-link")].map((link) => [link.getAttribute("href").slice(1), link])
);
const sections = [...sectionLinks.keys()]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => link.classList.remove("is-active"));
      const activeLink = sectionLinks.get(entry.target.id);
      if (activeLink) activeLink.classList.add("is-active");
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
}

window.addEventListener("resize", () => {
  if (window.innerWidth > 640) closeMenu();
});