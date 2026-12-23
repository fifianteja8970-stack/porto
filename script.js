/* ==========================================================
   Portfolio script
   1. Opens and closes the menu on small screens
   2. Highlights the current section in the navigation
   3. Stops unfinished placeholder links from doing anything
   4. Keeps the copyright year up to date
   (Smooth scrolling is handled in style.css.)
   ========================================================== */

/* ---------- 1. Mobile menu ---------- */
const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");

function setMenu(isOpen) {
  siteNav.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "Close" : "Menu";
}

menuButton.addEventListener("click", () => {
  setMenu(!siteNav.classList.contains("open"));
});

// Close the menu after choosing a section
navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

// Close the menu with the Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNav.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});

/* ---------- 2. Highlight the current section ---------- */
const sections = document.querySelectorAll("main section[id]");

function highlightCurrentSection() {
  // The current section is the last one whose top has passed this line
  const line = window.innerHeight * 0.35;
  let currentId = sections[0].id;

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= line) currentId = section.id;
  });

  // At the very bottom of the page, always highlight the last section
  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom) currentId = sections[sections.length - 1].id;

  navLinks.forEach((link) => {
    const isCurrent = link.getAttribute("href") === "#" + currentId;
    link.classList.toggle("active", isCurrent);
    if (isCurrent) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", highlightCurrentSection, { passive: true });
window.addEventListener("resize", highlightCurrentSection);
highlightCurrentSection();

/* ---------- 3. Placeholder links ---------- */
// Links that still have href="#" would jump to the top of the page.
// Once you replace # with a real address, the link works normally.
document.querySelectorAll('a[href="#"]').forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

/* ---------- 4. Copyright year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
