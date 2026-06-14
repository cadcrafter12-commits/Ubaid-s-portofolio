const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const yearTargets = document.querySelectorAll("[data-year]");
const form = document.querySelector("[data-contact-form]");

yearTargets.forEach((target) => {
  target.textContent = new Date().getFullYear();
});

if (navToggle && header) {
  navToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const status = form.querySelector("[data-form-status]");
    const formData = new FormData(form);
    const name = formData.get("name") || "there";
    const service = formData.get("service") || "your project";

    if (status) {
      status.textContent = `Thanks, ${name}. Your ${service} request is ready to send.`;
    }

    form.reset();
  });
}
