/* =============================
   DARK / LIGHT THEME TOGGLE
============================= */
const themeToggle = document.querySelector(".theme-toggle");
const body = document.body;

themeToggle?.addEventListener("click", () => {
  body.classList.toggle("light-theme");
  if (body.classList.contains("light-theme")) {
    body.style.background = "#ffffff";
    body.style.color = "#0a0a0f";
  } else {
    body.style.background = "#0a0a0f";
    body.style.color = "#f5f5f5";
  }
});

/* =============================
   SMOOTH SCROLL FOR NAV LINKS
============================= */
document.querySelectorAll('.nav-menu a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});

/* =============================
   AUTO SLIDER FOR PROJECTS
============================= */
let slideIndex = 0;
const slides = document.querySelectorAll(".thumbnail-slide");

function showSlides() {
  slides.forEach((slide, i) => {
    slide.style.transform = `translateX(${(i - slideIndex) * 100}%)`;
  });
}

function nextSlide() {
  slideIndex = (slideIndex + 1) % slides.length;
  showSlides();
}

if (slides.length > 0) {
  showSlides();
  setInterval(nextSlide, 3500); // Auto-slide every 3.5 seconds
}

/* =============================
   AUTO SLIDER FOR BEFORE/AFTER COMPARISON
============================= */
let comparisonIndex = 0;
const comparisonItems = document.querySelectorAll(".comparison-item");

function showComparison() {
  comparisonItems.forEach((item, i) => {
    item.style.transform = `translateX(${(i - comparisonIndex) * 100}%)`;
  });
}

function nextComparison() {
  comparisonIndex = (comparisonIndex + 1) % comparisonItems.length;
  showComparison();
}

if (comparisonItems.length > 0) {
  showComparison();
  setInterval(nextComparison, 3500);
}

/* =============================
   CONTACT FORM SIMULATION
============================= */
const contactForm = document.querySelector("#contact-form");

contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Your message has been sent successfully! 🚀");
  contactForm.reset();
});
