const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.classList.toggle("active");
  nav.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.classList.remove("active");
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  });
});

const projects = document.querySelectorAll("[data-project]");

projects.forEach((project) => {
  project.addEventListener("mousemove", (event) => {
    const visual = project.querySelector(".project-visual");
    if (!visual) return;

    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    visual.style.transform = `perspective(900px) rotateY(${x * 2}deg) rotateX(${y * -2}deg)`;
  });

  project.addEventListener("mouseleave", () => {
    const visual = project.querySelector(".project-visual");
    if (visual) visual.style.transform = "";
  });
});