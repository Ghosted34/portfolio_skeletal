/* ===================== THEME ===================== */
const root = document.documentElement;
const themeBtn = document.getElementById("theme-btn");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

const currentTheme = () =>
  root.dataset.theme || (prefersDark.matches ? "dark" : "light");

const syncThemeButton = () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  themeBtn.setAttribute("aria-label", `Switch to ${next} theme`);
  // Make sure the sun/moon icon matches even when the theme came from the OS
  root.dataset.theme = currentTheme();
};

themeBtn.addEventListener("click", () => {
  root.dataset.theme = currentTheme() === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch (e) {}
  syncThemeButton();
});
syncThemeButton();

/* ===================== MOBILE MENU ===================== */
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

const setMenu = (open) => {
  navMenu.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
};

navToggle.addEventListener("click", () =>
  setMenu(!navMenu.classList.contains("open"))
);
navMenu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => setMenu(false))
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

/* ===================== HEADER BORDER ON SCROLL ===================== */
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ===================== ACTIVE NAV LINK ===================== */
const links = [...document.querySelectorAll(".nav-link")];
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((l) =>
        l.classList.toggle("active", l.hash === `#${entry.target.id}`)
      );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));

/* ===================== FOOTER YEAR ===================== */
document.getElementById("year").textContent = new Date().getFullYear();
