const questions = document.querySelectorAll(".accordion-question");

questions.forEach((btn) => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";

    questions.forEach((item) => {
      item.setAttribute("aria-expanded", "false");
    });

    if (!expanded) {
      btn.setAttribute("aria-expanded", "true");
    }
  });
});
