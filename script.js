// Mobile navigation, modal behavior, form feedback, and fade-in animation.
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const emergencyModal = document.querySelector("#emergencyModal");
const openEmergencyModal = document.querySelector("#openEmergencyModal");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");
const fadeElements = document.querySelectorAll(".fade-in");

function openModal() {
  emergencyModal.classList.add("is-open");
  emergencyModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  emergencyModal.classList.remove("is-open");
  emergencyModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

openEmergencyModal.addEventListener("click", openModal);

closeModalButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && emergencyModal.classList.contains("is-open")) {
    closeModal();
  }
});

document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Thank you. Your message has been recorded for the barangay office.");
  event.target.reset();
});

document.querySelector(".emergency-form").addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Emergency report submitted. Please call the hotline if immediate help is needed.");
  event.target.reset();
  closeModal();
});

// Fade cards and sections into view as the user scrolls.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

fadeElements.forEach((element) => observer.observe(element));
