const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }),
);

const filterButtons = document.querySelectorAll(".filter");
const writeups = document.querySelectorAll(".writeup-card");
const emptyState = document.getElementById("emptyState");
filterButtons.forEach((button) =>
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    let visible = 0;
    writeups.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.hidden = !show;
      if (show) visible++;
    });
    emptyState.hidden = visible !== 0;
  }),
);

document.getElementById("year").textContent = new Date().getFullYear();
const copyEmail = document.getElementById("copyEmail");
copyEmail.addEventListener("click", async (event) => {
  event.preventDefault();
  const email = "elshorbagy998@gmail.com";
  const feedback = document.getElementById("copyFeedback");
  try {
    await navigator.clipboard.writeText(email);
    feedback.textContent = "EMAIL COPIED TO CLIPBOARD";
  } catch {
    feedback.textContent = "Please copy: " + email;
  }
  setTimeout(() => (feedback.textContent = ""), 3000);
});
