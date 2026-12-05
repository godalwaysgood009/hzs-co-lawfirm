document.documentElement.classList.add("has-js");

const menu = document.querySelector("#primary");
const toggle = document.querySelector(".menu-toggle");
const subnavs = [...menu.querySelectorAll(".subnav-toggle")];

function closeMenu() {
  menu.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  closeSubnavs();
}

function setSubnav(button, open) {
  document.getElementById(button.getAttribute("aria-controls")).hidden = !open;
  button.setAttribute("aria-expanded", String(open));
}

function closeSubnavs() {
  subnavs.forEach(button => setSubnav(button, false));
}

toggle.addEventListener("click", () => {
  if (menu.classList.contains("open")) {
    closeMenu();
  } else {
    menu.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
  }
});

for (const button of subnavs) {
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "false";
    closeSubnavs();
    setSubnav(button, open);
  });
}

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  const openSubnav = subnavs.find(button => button.getAttribute("aria-expanded") === "true");
  if (openSubnav) {
    setSubnav(openSubnav, false);
    openSubnav.focus();
  } else if (menu.classList.contains("open")) {
    closeMenu();
    toggle.focus();
  }
});

document.addEventListener("click", event => {
  if (!event.target.closest(".mast") || event.target.closest("#primary a")) {
    closeMenu();
  } else if (!event.target.closest(".nav-item, .menu-toggle")) {
    closeSubnavs();
  }
});
window.matchMedia("(min-width: 761px)").addEventListener("change", closeMenu);

function openPractice() {
  const section = document.getElementById(location.hash.slice(1));
  if (section?.matches("details.practice-detail")) {
    section.open = true;
    section.scrollIntoView({block: "start"});
  }
}
window.addEventListener("hashchange", openPractice);
openPractice();

// Keep the current section selected when switching languages.
for (const link of document.querySelectorAll(".languages a")) {
  link.addEventListener("click", () => {
    const practice = document.querySelector("details.practice-detail[open]");
    link.hash = practice ? practice.id : location.hash;
  });
}
