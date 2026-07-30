const themes = [
    {
      title: "Purple Blue",
      primary: "#6366f1",
      secondary: "#8b5cf6",
      accent: "#a855f7",
    },
    {
      title: "Pink Orange",
      primary: "#ec4899",
      secondary: "#f97316",
      accent: "#fb923c",
    },
    {
      title: "Green Emerald",
      primary: "#10b981",
      secondary: "#059669",
      accent: "#34d399",
    },
    {
      title: "Blue Cyan",
      primary: "#3b82f6",
      secondary: "#06b6d4",
      accent: "#22d3ee",
    },
    {
      title: "Red Rose",
      primary: "#ef4444",
      secondary: "#f43f5e",
      accent: "#fb7185",
    },
    {
      title: "Amber Orange",
      primary: "#f59e0b",
      secondary: "#ea580c",
      accent: "#fbbf24",
    },
  ],
  defaultTheme = {
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#a855f7",
  },
  defaultFont = "tajawal";

var theme = JSON.parse(localStorage.getItem("selectedTheme")) || defaultTheme,
  font = localStorage.getItem("selectedFont") || defaultFont,
  selectedFontBtn = document.querySelector(`.font-option[data-font="${font}"]`),
  defaultFontBtn = document.querySelector(
    `.font-option[data-font=${defaultFont}]`
  );

// Mobile Menu
const navigation = document.querySelector("#header .nav-links"),
  mobileMenuBtn = document.querySelector(".mobile-menu-btn"),
  mobileMenuIcon = mobileMenuBtn.querySelector("i");

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("active");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  mobileMenuBtn.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
  mobileMenuIcon.classList.toggle("fa-bars", !isOpen);
  mobileMenuIcon.classList.toggle("fa-xmark", isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (navigation.classList.contains("active")) {
      navigation.classList.remove("active");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenuBtn.setAttribute("aria-label", "فتح القائمة");
      mobileMenuIcon.classList.add("fa-bars");
      mobileMenuIcon.classList.remove("fa-xmark");
    }
  });
});

// Scroll Spy & Scroll to Top
let lastActiveSection = 0;
let scrollTicking = false;
window.addEventListener(
  "scroll",
  () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      scrollSpy();
      // Show Scroll To Top Button
      if (window.scrollY >= window.innerHeight / 2) {
        scrollToTop.style.opacity = "1";
        scrollToTop.style.visibility = "visible";
      } else {
        scrollToTop.style.opacity = "0";
        scrollToTop.style.visibility = "hidden";
      }
      scrollTicking = false;
    });
  },
  { passive: true }
);

// Scroll To Top Function
const scrollToTop = document.querySelector("#scroll-to-top");
scrollToTop.addEventListener("click", () => {
  window.scrollTo(0, 0);
});

// Toggle Light or Dark Theme
const themeToggleBtn = document.querySelector("#theme-toggle-button");
themeToggleBtn.addEventListener("click", () => {
  toggleTheme();
});

// Add Theme Buttons
addThemeBtns();
const selectedThemeBtn = document.querySelector(
    `.theme-option[data-primary="${theme.primary}"]`
  ),
  defaultThemeBtn = document.querySelector(
    `.theme-option[data-primary="${defaultTheme.primary}"]`
  );

// Open & Close Settings Page
const settingsBtn = document.querySelector("#settings-toggle"),
  closeSettingsBtn = document.querySelector("#close-settings"),
  settingsPage = document.querySelector("#settings-sidebar");

function openSettings() {
  settingsPage.classList.remove("translate-x-full");
  settingsPage.setAttribute("aria-hidden", "false");
  settingsBtn.style.right = "20rem";
  settingsBtn.setAttribute("aria-expanded", "true");
}

function closeSettings() {
  settingsPage.classList.add("translate-x-full");
  settingsPage.setAttribute("aria-hidden", "true");
  settingsBtn.style.right = "0";
  settingsBtn.setAttribute("aria-expanded", "false");
}

settingsBtn.addEventListener("click", () => {
  const isOpen = !settingsPage.classList.contains("translate-x-full");
  isOpen ? closeSettings() : openSettings();
});

closeSettingsBtn.addEventListener("click", () => {
  closeSettings();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !settingsPage.classList.contains("translate-x-full")) {
    closeSettings();
  }
});

document.addEventListener("click", (e) => {
  const isSidebarOpen = !settingsPage.classList.contains("translate-x-full");
  const clickedInsideSidebar = e.target.closest("#settings-sidebar");
  const clickedToggleBtn = e.target.closest("#settings-toggle");
  if (isSidebarOpen && !clickedInsideSidebar && !clickedToggleBtn) {
    closeSettings();
  }
});

// Set font
const fontButtons = document.querySelectorAll(".font-option");
fontButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    font = e.currentTarget.dataset.font;
    setFont(font, e.currentTarget);
  });
});

// Set theme
const themeButtons = document.querySelectorAll(".theme-option");
themeButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    theme = {
      primary: e.currentTarget.dataset.primary,
      secondary: e.currentTarget.dataset.secondary,
      accent: e.currentTarget.dataset.accent,
    };
    setTheme(theme, e.currentTarget);
  });
});

// Reset default theme
const resetSettingsBtn = document.querySelector("#reset-settings");
resetSettingsBtn.addEventListener("click", () => {
  setTheme(defaultTheme, defaultThemeBtn);
  setFont(defaultFont, defaultFontBtn);
});

// Navs & tabs
const portfolioNavs = document.querySelectorAll(".portfolio-filter"),
  portfolioTabs = document.querySelectorAll(".portfolio-item");

portfolioNavs.forEach((nav) => {
  nav.addEventListener("click", (e) => {
    filter(portfolioNavs, e.currentTarget, portfolioTabs);
  });
});

// Carousel
const prevBtn = document.querySelector("#prev-testimonial"),
  nextBtn = document.querySelector("#next-testimonial"),
  indicators = document.querySelectorAll(".carousel-indicator");

nextBtn.addEventListener("click", () => {
  carouselSlide(1);
});

prevBtn.addEventListener("click", () => {
  carouselSlide(-1);
});

indicators.forEach((indicator) => {
  indicator.addEventListener("click", () => {
    carouselIndex = Number(indicator.getAttribute("data-index"));
    slide();
  });
});

let resizeTimeout;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    slide();
  }, 150);
});

const customSelectWrappers = document.querySelectorAll(".custom-select-wrapper");
customSelectWrappers.forEach((wrapper) => {
  const trigger = wrapper.querySelector(".custom-select");
  const optionsBox = wrapper.querySelector(".custom-options");
  const selectedText = trigger.querySelector(".selected-text");

  const hiddenInput = document.createElement("input");
  hiddenInput.type = "hidden";
  hiddenInput.name = trigger.dataset.name;
  wrapper.appendChild(hiddenInput);

  const closeSelect = () => {
    optionsBox.classList.add("hidden");
    trigger.setAttribute("aria-expanded", "false");
  };
  const closeAllSelects = () => {
    document.querySelectorAll(".custom-options").forEach((o) => o.classList.add("hidden"));
    document.querySelectorAll(".custom-select").forEach((t) => t.setAttribute("aria-expanded", "false"));
  };

  trigger.addEventListener("click", () => {
    const isOpen = trigger.getAttribute("aria-expanded") === "true";
    closeAllSelects();
    if (!isOpen) {
      optionsBox.classList.remove("hidden");
      trigger.setAttribute("aria-expanded", "true");
    }
  });

  trigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      trigger.click();
    } else if (e.key === "Escape") {
      closeSelect();
    }
  });

  optionsBox.querySelectorAll(".custom-option").forEach((option) => {
    option.addEventListener("click", () => {
      selectedText.textContent = option.dataset.value;
      selectedText.classList.remove("text-slate-500", "dark:text-slate-400");
      selectedText.classList.add("text-slate-800", "dark:text-white");
      hiddenInput.value = option.dataset.value;
      closeSelect();
      clearFieldError(trigger, trigger.dataset.name);
    });
  });
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".custom-select-wrapper")) {
    document.querySelectorAll(".custom-options").forEach((o) => o.classList.add("hidden"));
    document.querySelectorAll(".custom-select").forEach((t) => t.setAttribute("aria-expanded", "false"));
  }
});

const contactForm = document.querySelector('form[aria-label="نموذج التواصل"]');

const validationRules = {
  "full-name": (value) => {
    if (!value.trim()) return "من فضلك اكتب اسمك الكامل";
    if (value.trim().length < 3) return "الاسم لازم يكون 3 أحرف على الأقل";
    return "";
  },
  email: (value) => {
    if (!value.trim()) return "من فضلك اكتب بريدك الإلكتروني";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()))
      return "البريد الإلكتروني غير صحيح";
    return "";
  },
  phone: (value) => {
    if (!value.trim()) return ""; // اختياري
    if (!/^[+\d][\d\s-]{7,}$/.test(value.trim()))
      return "رقم الهاتف غير صحيح";
    return "";
  },
  "project-type": (value) => (!value ? "من فضلك اختر نوع المشروع" : ""),
  budget: (value) => (!value ? "من فضلك اختر الميزانية المتوقعة" : ""),
  "project-details": (value) => {
    if (!value.trim()) return "من فضلك اكتب تفاصيل مشروعك";
    if (value.trim().length < 10) return "محتاجين تفاصيل أكتر شوية (10 أحرف على الأقل)";
    return "";
  },
};

function getFieldControl(name) {
  return (
    contactForm.querySelector(`[name="${name}"]`) ||
    contactForm.querySelector(`.custom-select[data-name="${name}"]`)
  );
}

function getFieldValue(name) {
  const isCustomSelect = name === "project-type" || name === "budget";
  if (isCustomSelect) {
    const hiddenInput = contactForm.querySelector(`input[type="hidden"][name="${name}"]`);
    return hiddenInput ? hiddenInput.value : "";
  }
  const control = getFieldControl(name);
  return control ? control.value || "" : "";
}

function showFieldError(name, message) {
  const errorEl = document.getElementById(`${name}-error`);
  const control = getFieldControl(name);
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.toggle("hidden", !message);
  }
  if (control) {
    control.classList.toggle("border-red-500", Boolean(message));
    control.classList.toggle("dark:border-red-500", Boolean(message));
  }
}

function clearFieldError(control, name) {
  showFieldError(name, "");
}

function validateField(name) {
  const control = getFieldControl(name);
  if (!control) return true;
  const value = getFieldValue(name);
  const message = validationRules[name] ? validationRules[name](value) : "";
  showFieldError(name, message);
  return !message;
}

if (contactForm) {
  Object.keys(validationRules).forEach((name) => {
    const control = getFieldControl(name);
    if (!control || control.classList.contains("custom-select")) return;
    control.addEventListener("blur", () => validateField(name));
    control.addEventListener("input", () => {
      const errorEl = document.getElementById(`${name}-error`);
      if (errorEl && !errorEl.classList.contains("hidden")) validateField(name);
    });
  });

  let isSubmitting = false;

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const fieldNames = Object.keys(validationRules);
    const results = fieldNames.map((name) => validateField(name));
    const isValid = results.every(Boolean);

    if (!isValid) {
      const firstInvalidName = fieldNames[results.indexOf(false)];
      const firstInvalidControl = getFieldControl(firstInvalidName);
      firstInvalidControl?.focus();
      return;
    }

    isSubmitting = true;
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalContent = submitBtn.innerHTML;
    const liveRegion = document.getElementById("form-status-live");

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());
    console.log("Contact form data:", data);

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-check me-2" aria-hidden="true"></i> تم الإرسال بنجاح';
    if (liveRegion) liveRegion.textContent = "تم إرسال رسالتك بنجاح، هنتواصل معاك قريب.";

    setTimeout(() => {
      contactForm.reset();
      contactForm.querySelectorAll(".custom-select-wrapper").forEach((wrapper) => {
        const trigger = wrapper.querySelector(".custom-select");
        const selectedText = trigger.querySelector(".selected-text");
        const hiddenInput = wrapper.querySelector('input[type="hidden"]');
        selectedText.textContent =
          trigger.dataset.name === "project-type" ? "اختر نوع المشروع" : "اختر الميزانية";
        selectedText.classList.add("text-slate-500", "dark:text-slate-400");
        selectedText.classList.remove("text-slate-800", "dark:text-white");
        hiddenInput.value = "";
      });
      fieldNames.forEach((name) => showFieldError(name, ""));
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalContent;
      if (liveRegion) liveRegion.textContent = "";
      isSubmitting = false;
    }, 2500);
  });
}

// Functions
function scrollSpy() {
  const pageSections = document.querySelectorAll("#main-content section"),
    navLinks = document.querySelectorAll("#header .nav-links a");
  // Set the active section
  let activeSectionIndex = 0;
  pageSections.forEach((section, i) => {
    var sectionOffset = section.offsetTop - 88.8;
    if (window.scrollY >= sectionOffset) {
      activeSectionIndex = i;
    }
  });
  if (activeSectionIndex !== lastActiveSection) {
    navLinks.forEach((link) => {
      // Removing the last active class
      if (link.hash == `#${pageSections[lastActiveSection].id}`) {
        link.classList.remove("active");
      }
      // Adding active to the new visible section
      if (link.hash == `#${pageSections[activeSectionIndex].id}`) {
        link.classList.add("active");
      }
    });
  }
  lastActiveSection = activeSectionIndex;
}

function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.classList.contains("dark");
  html.classList.remove(isDark ? "dark" : "light");
  html.classList.add(isDark ? "light" : "dark");
  localStorage.setItem("theme", isDark ? "light" : "dark");
}

function addThemeBtns() {
  const themesSection = document.querySelector("#theme-colors-grid");
  var themesContainer = ``;
  themes.forEach((theme) => {
    themesContainer += `
    <button class="theme-option w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm" title="${theme.title}" data-primary="${theme.primary}" data-secondary="${theme.secondary}" data-accent="${theme.accent}" style="background: linear-gradient(135deg, ${theme.primary}, ${theme.secondary});"></button>
  `;
  });
  themesSection.innerHTML = themesContainer;
}

function setFont(font, fontBtn) {
  var currentFont = document.body.classList[0];
  document.body.classList.replace(currentFont, `font-${font}`);
  localStorage.setItem("selectedFont", font);
  fontButtons.forEach((btn) => {
    btn.classList.remove(
      "active",
      "border-primary",
      "bg-slate-50",
      "dark:bg-slate-800"
    );
    btn.classList.add("border-slate-200", "dark:border-slate-700");
  });
  fontBtn.classList.add(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800"
  );
  fontBtn.classList.remove("border-slate-200", "dark:border-slate-700");
}

function setTheme(theme, themeBtn) {
  document.documentElement.style = `
    --color-primary: ${theme.primary};
    --color-secondary: ${theme.secondary};
    --color-accent: ${theme.accent};
    `;
  localStorage.setItem("selectedTheme", JSON.stringify(theme));
  themeButtons.forEach((btn) => {
    btn.classList.remove(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900"
    );
  });
  themeBtn.classList.add(
    "ring-2",
    "ring-primary",
    "ring-offset-2",
    "ring-offset-white",
    "dark:ring-offset-slate-900"
  );
}

function filter(navs, currentNav, tabs) {
  navs.forEach((nav) => {
    nav.classList.remove(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white"
    );
    nav.classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "border",
      "border-slate-300",
      "dark:border-slate-700"
    );
  });
  currentNav.classList.add(
    "active",
    "bg-linear-to-r",
    "from-primary",
    "to-secondary",
    "text-white"
  );
  currentNav.classList.remove(
    "bg-white",
    "dark:bg-slate-800",
    "text-slate-600",
    "dark:text-slate-300",
    "border",
    "border-slate-300",
    "dark:border-slate-700"
  );
  tabs.forEach((tab) => {
    tab.style.opacity = "0";
    tab.style.transform = "scale(0.8)";
  });
  setTimeout(() => {
    tabs.forEach((tab) => {
      if (
        currentNav.dataset.filter !== tab.dataset.category &&
        currentNav.dataset.filter !== "all"
      ) {
        tab.style.display = "none";
      } else {
        tab.style.display = "block";
      }
      setTimeout(() => {
        tab.style.opacity = "1";
        tab.style.transform = "scale(1)";
      }, 50);
    });
  }, 300);
}

let carouselIndex = 0;
function carouselSlide(step) {
  carouselIndex += step;
  slide();
}

function slide() {
  const carousel = document.querySelector("#testimonials-carousel"),
    cards = document.querySelectorAll(".testimonial-card");
  let viewedCardsCount =
    window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  let maxSteps = cards.length - viewedCardsCount;
  if (carouselIndex > maxSteps) {
    carouselIndex = 0;
  } else if (carouselIndex < 0) {
    carouselIndex = maxSteps;
  }
  const stepPercentage = 100 / viewedCardsCount;
  const result = carouselIndex * stepPercentage;
  carousel.style.transform = `translateX(${result}%)`;
  setIndicatorPosition();
}

function setIndicatorPosition() {
  indicators.forEach((indicator) => {
    indicator.classList.remove("active", "bg-accent", "scale-125");
    indicator.classList.add("bg-slate-400", "dark:bg-slate-600");
    if (indicator.getAttribute("data-index") == carouselIndex) {
      indicator.classList.remove("bg-slate-400", "dark:bg-slate-600");
      indicator.classList.add("active", "bg-accent", "scale-125");
    }
  });
}

window.addEventListener("load", () => {
  document.documentElement.className = localStorage.getItem("theme") || "dark";
  setTheme(theme, selectedThemeBtn);
  setFont(font, selectedFontBtn);
  portfolioTabs.forEach((tab) => {
    tab.style.transition = "opacity 0.3s, transform 0.3s";
  });
  setIndicatorPosition();
});