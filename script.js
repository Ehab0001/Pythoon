const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("main section");
const revealElements = document.querySelectorAll(".reveal");
const langToggle = document.getElementById("langToggle");
const newsletterForm = document.getElementById("newsletterForm");
const newsletterFeedback = document.getElementById("newsletterFeedback");

let currentLanguage = "en";

function setActiveNav() {
  const scrollY = window.scrollY + 120;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollY >= top && scrollY < bottom) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    }
  });
}

function revealOnScroll() {
  const triggerPoint = window.innerHeight * 0.9;
  revealElements.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < triggerPoint) {
      el.classList.add("visible");
    }
  });
}

function updateLanguage(lang) {
  currentLanguage = lang;
  const isArabic = lang === "ar";

  document.documentElement.lang = isArabic ? "ar" : "en";
  document.documentElement.dir = isArabic ? "rtl" : "ltr";

  document.querySelectorAll("[data-en][data-ar]").forEach((element) => {
    element.textContent = isArabic ? element.getAttribute("data-ar") : element.getAttribute("data-en");
  });

  const emailInput = document.getElementById("newsletterEmail");
  emailInput.placeholder = isArabic ? "you@example.com" : "you@example.com";

  langToggle.textContent = isArabic ? "EN" : "AR";
  langToggle.setAttribute("aria-label", isArabic ? "Switch to English" : "التبديل إلى العربية");
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function handleNewsletterSubmit(event) {
  event.preventDefault();
  const emailInput = document.getElementById("newsletterEmail");
  const email = emailInput.value.trim();

  if (!email) {
    newsletterFeedback.className = "newsletter-feedback error";
    newsletterFeedback.textContent = currentLanguage === "ar" ? "يرجى إدخال البريد الإلكتروني." : "Please enter your email.";
    return;
  }

  if (!validateEmail(email)) {
    newsletterFeedback.className = "newsletter-feedback error";
    newsletterFeedback.textContent = currentLanguage === "ar" ? "يرجى إدخال بريد إلكتروني صحيح." : "Please enter a valid email address.";
    return;
  }

  newsletterFeedback.className = "newsletter-feedback success";
  newsletterFeedback.textContent = currentLanguage === "ar" ? "تم الاشتراك بنجاح. شكرا لك." : "Subscribed successfully. Thank you.";
  newsletterForm.reset();
}

langToggle.addEventListener("click", () => {
  updateLanguage(currentLanguage === "en" ? "ar" : "en");
});

newsletterForm.addEventListener("submit", handleNewsletterSubmit);

window.addEventListener("scroll", () => {
  setActiveNav();
  revealOnScroll();
});

setActiveNav();
revealOnScroll();
updateLanguage("en");
