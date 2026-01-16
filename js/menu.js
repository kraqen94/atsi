document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menuToggle");
  const nav = document.querySelector(".nav");
  const overlay = document.getElementById("menuOverlay");
  const links = document.querySelectorAll(".nav a");

  function openMenu() {
    nav.classList.add("active");
    overlay.classList.add("active");
    toggle.textContent = "✕";
  }

  function closeMenu() {
    nav.classList.remove("active");
    overlay.classList.remove("active");
    toggle.textContent = "☰";
  }

  toggle.addEventListener("click", () => {
    nav.classList.contains("active") ? closeMenu() : openMenu();
  });

  overlay.addEventListener("click", closeMenu);

  links.forEach(link => {
    link.addEventListener("click", closeMenu);
  });
});
