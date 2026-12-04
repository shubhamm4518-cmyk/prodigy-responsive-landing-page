const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const contactForm = document.getElementById("contact-form");

// 1. Change navbar styling and active nav link on scroll
function handleScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 50);

  let currentId = sections[0].id;
  const scrollPosition = window.scrollY + 120;

  sections.forEach((section) => {
    if (scrollPosition >= section.offsetTop) {
      currentId = section.id;
    }
  });

  const nearBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 10;

  if (nearBottom) {
    currentId = sections[sections.length - 1].id;
  }

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", isActive);
  });
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// 2. Mobile hamburger menu controls
function closeMobileMenu() {
  navMenu.classList.remove("open");
  menuToggle.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMobileMenu();
  }
});

// 3. Basic contact form validation
function setFieldError(input, errorId, message) {
  const errorEl = document.getElementById(errorId);
  errorEl.textContent = message;
  input.classList.toggle("invalid", Boolean(message));
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const statusEl = document.getElementById("form-status");

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let isValid = true;

  if (name.length < 2) {
    setFieldError(nameInput, "name-error", "Please enter your name (at least 2 characters).");
    isValid = false;
  } else {
    setFieldError(nameInput, "name-error", "");
  }

  if (!emailPattern.test(email)) {
    setFieldError(emailInput, "email-error", "Please enter a valid email address.");
    isValid = false;
  } else {
    setFieldError(emailInput, "email-error", "");
  }

  if (message.length < 10) {
    setFieldError(messageInput, "message-error", "Please enter at least 10 characters.");
    isValid = false;
  } else {
    setFieldError(messageInput, "message-error", "");
  }

  if (isValid) {
    statusEl.textContent = "Message received. We will reply within one business day.";
    contactForm.reset();
  } else {
    statusEl.textContent = "";
  }
});