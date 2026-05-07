// ── Dark Mode Toggle ─────────────────────────────────
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme") || "light";
root.setAttribute("data-theme", savedTheme);

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// ── CTA Button ───────────────────────────────────────
const ctaBtn = document.getElementById("cta-btn");
ctaBtn.addEventListener("click", () => {
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
});

// ── Contact Form ─────────────────────────────────────
const form = document.getElementById("contact-form");
const toast = document.getElementById("toast");

function showToast(message, type = "success") {
  toast.textContent = message;
  toast.className = `toast ${type} show`;
  setTimeout(() => {
    toast.className = "toast";
  }, 3500);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  console.log("Form submitted:", data);
  showToast("Message sent! We will be in touch soon.");
  form.reset();
});

// ── Footer Year ──────────────────────────────────────
document.getElementById("year").textContent = new Date().getFullYear();
