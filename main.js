const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());

const saved = localStorage.getItem("theme");
if (saved) document.documentElement.dataset.theme = saved;

document.querySelector(".theme").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
  document.querySelector(".theme").textContent = next === "light" ? "☾" : "☀";
});

document.querySelector(".theme").textContent =
  document.documentElement.dataset.theme === "light" ? "☾" : "☀";

const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".menu");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll("[data-split]").forEach((line) => {
  const text = line.textContent;
  line.textContent = "";
  [...text].forEach((char, index) => {
    const span = document.createElement("span");
    span.className = "char";
    span.style.animationDelay = `${index * 0.045}s`;
    span.textContent = char;
    line.appendChild(span);
  });
});

const reveal = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      reveal.unobserve(entry.target);
    });
  },
  { threshold: 0.18 }
);
document.querySelectorAll(".reveal").forEach((node, index) => {
  node.style.animationDelay = `${(index % 4) * 0.08}s`;
  reveal.observe(node);
});

const bar = document.querySelector(".progress span");
const toTop = document.querySelector(".to-top");
window.addEventListener(
  "scroll",
  () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    toTop.classList.toggle("show", window.scrollY > 500);
  },
  { passive: true }
);
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
const stars = Array.from({ length: 90 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: Math.random() * 1.4 + 0.3,
  s: Math.random() * 0.25 + 0.05,
}));

function drawStars() {
  const { width, height } = canvas;
  ctx.clearRect(0, 0, width, height);
  const light = document.documentElement.dataset.theme === "light";
  ctx.fillStyle = light ? "rgba(30, 50, 90, 0.35)" : "rgba(220, 235, 255, 0.85)";
  stars.forEach((star) => {
    star.y -= star.s / height;
    if (star.y < 0) star.y = 1;
    ctx.globalAlpha = 0.35 + star.r / 2;
    ctx.beginPath();
    ctx.arc(star.x * width, star.y * height, star.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(drawStars);
}

function sizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
sizeCanvas();
window.addEventListener("resize", sizeCanvas);
drawStars();

const form = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
form.addEventListener("input", () => {
  formStatus.textContent = "";
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  if (!name || !email || !message) {
    formStatus.textContent = "Add your name, email, and a short message.";
    return;
  }
  const subject = encodeURIComponent(`Portfolio note from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
  formStatus.textContent = "Opening your email app with this message.";
  window.location.href = `mailto:malviyaishwar682@gmail.com?subject=${subject}&body=${body}`;
});
