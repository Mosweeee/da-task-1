// ---------- Theme switcher ----------
const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  // the button shows the theme you will switch TO
  themeBtn.textContent = theme === "dark" ? "Light" : "Dark";
  try { localStorage.setItem("theme", theme); } catch (e) { /* storage may be blocked */ }
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) { /* ignore */ }
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(saved || (prefersDark ? "dark" : "light"));

themeBtn.addEventListener("click", () => {
  applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// ---------- Project filter ----------
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".card");
const count = document.getElementById("count");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;

    chips.forEach((c) => {
      const on = c === chip;
      c.classList.toggle("active", on);
      c.setAttribute("aria-pressed", String(on));
    });

    let shown = 0;
    cards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.hidden = !match;
      if (match) shown++;
    });
    count.textContent = `Showing ${shown} of ${cards.length} projects`;
  });
});

// ---------- Contact form validation ----------
const form = document.getElementById("contact-form");
const success = document.getElementById("form-success");

const rules = {
  name: { test: (v) => v.trim().length > 0, msg: "Please enter your name." },
  email: { test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: "Enter a valid email, like name@example.com." },
  message: { test: (v) => v.trim().length >= 10, msg: "Write at least 10 characters." },
};

function validateField(id) {
  const input = document.getElementById(id);
  const error = document.getElementById(`${id}-error`);
  const ok = rules[id].test(input.value);
  error.textContent = ok ? "" : rules[id].msg;
  input.classList.toggle("invalid", !ok);
  input.setAttribute("aria-invalid", String(!ok));
  return ok;
}

Object.keys(rules).forEach((id) => {
  document.getElementById(id).addEventListener("input", () => {
    success.textContent = "";
    if (document.getElementById(id).classList.contains("invalid")) validateField(id);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  success.textContent = "";

  const results = Object.keys(rules).map(validateField);
  if (results.every(Boolean)) {
    const name = document.getElementById("name").value.trim();
    success.textContent = `Thanks, ${name}! Your message is ready to send.`;
    form.reset();
  }
});
