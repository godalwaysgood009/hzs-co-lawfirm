const menu = document.querySelector("#primary");
const toggle = document.querySelector(".menu-toggle");

function closeMenu() {
  menu.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}

toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    closeMenu();
    toggle.focus();
  }
});

document.addEventListener("click", event => {
  if (!event.target.closest(".mast")) closeMenu();
});
window.matchMedia("(min-width: 801px)").addEventListener("change", closeMenu);

const slideButtons = [...document.querySelectorAll(".slide-index")];
for (const button of slideButtons) {
  button.addEventListener("click", () => {
    for (const candidate of slideButtons) {
      const selected = candidate === button;
      document.getElementById(candidate.getAttribute("aria-controls")).hidden = !selected;
      candidate.setAttribute("aria-pressed", String(selected));
    }
  });
}

function openPractice() {
  const section = document.getElementById(location.hash.slice(1));
  if (section?.matches("details.practice-detail")) {
    section.open = true;
    section.scrollIntoView({block: "start"});
  }
}
window.addEventListener("hashchange", openPractice);
openPractice();

// Keep a specific practice selected when switching languages.
for (const link of document.querySelectorAll(".languages a")) {
  link.addEventListener("click", () => {
    const practice = document.querySelector("details.practice-detail[open]");
    if (practice) link.hash = practice.id;
  });
}
