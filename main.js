const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());

const cards = document.querySelectorAll(".cards li");
const reveal = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-open");
    });
  },
  { threshold: 0.35 }
);
cards.forEach((card) => reveal.observe(card));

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
