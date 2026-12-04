document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  }));
  document.querySelectorAll(".quiz-option").forEach(button => button.addEventListener("click", () => {
    const feedback = document.querySelector(".quiz-feedback");
    document.querySelectorAll(".quiz-option").forEach(b => b.classList.remove("selected-correct","selected-wrong"));
    const correct = button.dataset.answer === "correct";
    button.classList.add(correct ? "selected-correct" : "selected-wrong");
    if (feedback) feedback.textContent = correct ? "Correct! <nav> is the semantic element for primary navigation." : "Not quite. Think about the semantic element specifically made for navigation links.";
  }));
  document.querySelectorAll(".demo-auth").forEach(form => form.addEventListener("submit", e => {
    e.preventDefault();
    const message = form.querySelector(".form-message");
    if (message) message.textContent = "This is a visual demo. Secure account creation and login will be enabled after Firebase is configured.";
  }));
});