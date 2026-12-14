const developer = {
  name: "Айдеми",
  position: "Frontend Developer",
  age: 19,
  projectsCount: 2,
  monthsLearning: 5,
  isAvailable: true,
  contacts: {
    email: "aydemikalybaeva@gmail.com",
    phone: "+996 703 766 243",
    city: "Бишкек"
  },
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
  services: [
    { icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой.", serviceKey: "landing" },
    { icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера.", serviceKey: "landing" },
    { icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript.", serviceKey: "app" }
  ]
};

console.log(developer.name);
console.log(developer.projectsCount);
console.log(developer.contacts.email);
console.log(developer.contacts.city);
console.log(developer.skills);

developer.position = "JavaScript Developer";
developer.projectsCount = developer.projectsCount + 1;
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";

developer.services.push({
  icon: "⚙",
  title: "Веб-приложения",
  description: "Разрабатываю интерактивные веб-приложения под ваши задачи.", serviceKey: "app"
});

const removedSkill = developer.skills.pop();
console.log(removedSkill);
console.log(developer.skills.length);

console.log("Есть ли name в developer:", "name" in developer);
console.log("Есть ли email в contacts:", "email" in developer.contacts);
developer.middleName = undefined;
developer.contacts.telegram = null;
developer.tempNote = "Временная заметка";
delete developer.tempNote;
console.log("tempNote после удаления:", "tempNote" in developer);

const heroKicker = document.querySelector(".hero-kicker");
if (heroKicker) {
  heroKicker.textContent = "Привет! Я " + developer.name + " 👋";
}

const heroPosition = document.querySelector("#developer-position");
if (heroPosition) {
  heroPosition.textContent = developer.position;
}

const aboutCity = document.querySelector("#developer-city");
const aboutEmail = document.querySelector("#developer-email");
if (aboutCity) aboutCity.textContent = "Город: " + developer.contacts.city;
if (aboutEmail) aboutEmail.textContent = "Email: " + developer.contacts.email;

const statProjects = document.querySelector("#stat-projects");
const statExperience = document.querySelector("#stat-experience");
const statSkills = document.querySelector("#stat-skills");
if (statProjects) statProjects.textContent = developer.projectsCount;
if (statExperience) statExperience.textContent = developer.monthsLearning;
if (statSkills) statSkills.textContent = developer.skills.length;

const availabilityEl = document.querySelector("#developer-availability");
if (availabilityEl) {
  availabilityEl.textContent = developer.isAvailable === true
    ? "Открыт к новым проектам"
    : "Сейчас не принимаю проекты";
}

for (let i = developer.skills.length - 1; i >= 0; i--) {
  console.log(developer.skills[i]);
}

function sayHello() {
  console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

function greet(name) {
  console.log(`Привет, ${name}`);
}
greet("Айбек");
greet("Алина");

function calculateTotal(price, quantity) {
  return price * quantity;
}
console.log(calculateTotal(500, 3));

function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}
console.log(calculateDiscount(1000, 15));

function printNumber() {
  console.log(10);
}
function returnNumber() {
  return 10;
}
const a = printNumber();
const b = returnNumber();
console.log(a);
console.log(b);

function getDeveloperInfo() {
  return "Разработчик: " + developer.name;
}
console.log(getDeveloperInfo());

const getProjectCount = function () {
  return developer.projectsCount;
};
console.log(getProjectCount());

const getExperience = () => developer.monthsLearning;
console.log(getExperience());

function first() {
  return "JavaScript";
}
const second = function () {
  return "JavaScript";
};
const third = () => "JavaScript";
console.log(first(), second(), third());

function showSkills(skills) {
  for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
  }
}
showSkills(developer.skills);

function createSkillTag(skill) {
  const span = document.createElement("span");
  span.classList.add("skill");
  span.textContent = skill;
  return span;
}

function renderSkills(skills) {
  const container = document.querySelector("#skills-list");
  if (!container) return;
  container.replaceChildren();
  for (let i = 0; i < skills.length; i++) {
    container.appendChild(createSkillTag(skills[i]));
  }
}

function createServiceCard(service, index) {
  const card = document.createElement("article");
  card.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const desc = document.createElement("p");
  desc.textContent = service.description;

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗";

  const orderBtn = document.createElement("button");
  orderBtn.type = "button";
  orderBtn.classList.add("button", "button-outline", "service-order-btn");
  orderBtn.dataset.service = service.serviceKey;
  orderBtn.textContent = "Заказать";
    

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(desc);
  card.appendChild(arrow);
  card.appendChild(orderBtn);

  return card;
}

function renderServices(services) {
  const container = document.querySelector("#services-list");
  if (!container) return;
  container.replaceChildren();
  for (let i = 0; i < services.length; i++) {
    container.appendChild(createServiceCard(services[i], i));
  }
}

renderSkills(developer.skills);
renderServices(developer.services);

// --- 1. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ ---
const themeBtn = document.querySelector("#theme-toggle") || document.querySelector(".theme-toggle");

function updateThemeButton() {
  if (!themeBtn) return;
  const isDark = document.body.classList.contains("dark");

  themeBtn.textContent = isDark ? "☀️" : "☾";
  themeBtn.setAttribute("aria-pressed", String(isDark));
  themeBtn.setAttribute(
    "aria-label",
    isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
  );
}

if (themeBtn) {
  updateThemeButton();
  themeBtn.addEventListener("click", (event) => {
    console.log("Тип события:", event.type, "| Элемент:", event.target);
    document.body.classList.toggle("dark");
    updateThemeButton();
  });
}

// --- 2. FAQ-АККОРДЕОН ---
const questions = document.querySelectorAll(".faq-question");

for (const btn of questions) {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    if (!item) return;

    const isAlreadyOpen = item.classList.contains("active");

    for (const otherBtn of questions) {
      const otherItem = otherBtn.closest(".faq-item");
      if (otherItem) {
        otherItem.classList.remove("active");
      }
      otherBtn.setAttribute("aria-expanded", "false");

      const otherIcon = otherBtn.querySelector(".faq-icon") || otherBtn.querySelector("span");
      if (otherIcon) {
        otherIcon.textContent = "＋";
      }
    }

    if (!isAlreadyOpen) {
      item.classList.add("active");
      btn.setAttribute("aria-expanded", "true");

      const icon = btn.querySelector(".faq-icon") || btn.querySelector("span");
      if (icon) {
        icon.textContent = "−";
      }
    }
  });
}

// --- 3. СЛАЙДЕР ОТЗЫВОВ ---
const reviews = [
  {
    text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
    author: "Алина М.",
    role: "Учебный отзыв (вымышленный)",
    rating: 5
  },
  {
    text: "«Понравилось делать аккордеон и слайдер на чистом JS с проверкой доступности.»",
    author: "Азамат И.",
    role: "Студент курса веб-разработки",
    rating: 5
  },
  {
    text: "«Понятная практика: работа с массивами объектов и циклическим переключением работает чётко.»",
    author: "Айгерим Т.",
    role: "Начинающий фронтенд-разработчик",
    rating: 4
  }
];

let currentIndex = 0;

const reviewTextEl = document.querySelector("#review-text") || document.querySelector(".review-card blockquote");
const authorNameEl = document.querySelector("#review-author") || document.querySelector(".review-person strong");
const reviewRoleEl = document.querySelector("#review-role");
const reviewAvatarEl = document.querySelector("#review-avatar");
const ratingEl = document.querySelector("#review-stars") || document.querySelector(".review-stars");
const counterEl = document.querySelector("#review-counter") || document.querySelector(".review-controls span");
const prevBtn = document.querySelector("#prev-review");
const nextBtn = document.querySelector("#next-review");

function getInitials(fullName) {
  return fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function renderSlide() {
  const review = reviews[currentIndex];
  if (!review) return;

  if (reviewTextEl) reviewTextEl.textContent = review.text;
  if (authorNameEl) authorNameEl.textContent = review.author;
  if (reviewRoleEl && review.role) reviewRoleEl.textContent = review.role;
  if (reviewAvatarEl) reviewAvatarEl.textContent = getInitials(review.author);
  if (ratingEl) {
    ratingEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  }
  if (counterEl) {
    const currentFormatted = String(currentIndex + 1).padStart(2, "0");
    const totalFormatted = String(reviews.length).padStart(2, "0");
    counterEl.textContent = `${currentFormatted} / ${totalFormatted}`;
  }
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

if (prevBtn) prevBtn.addEventListener("click", prevSlide);
if (nextBtn) nextBtn.addEventListener("click", nextSlide);
renderSlide();

// --- 4. ПРИВЕТСТВИЕ ПОСЕТИТЕЛЯ ---
const visitorNameInput = document.getElementById("visitor-name");
const greetButton = document.getElementById("greet-button");
const greetingMessage = document.getElementById("greeting-message");

if (greetButton && visitorNameInput && greetingMessage) {
  greetButton.addEventListener("click", () => {
    const cleanName = visitorNameInput.value.trim();
    greetingMessage.textContent = cleanName
      ? `Привет, ${cleanName}! Рады видеть тебя в Growing Landing 👋`
      : "Привет, будущий разработчик! 👋";
  });
}

// ==========================================
// ПОРТФОЛИО: ПОИСК, ФИЛЬТРАЦИЯ, СОРТИРОВКА
// ==========================================
const projects = [
  { id: 1, title: "Green Leaf Landing", description: "Промо-страница экологического сервиса.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2025, image: "dog/1.jpg" },
  { id: 2, title: "FitStart Landing", description: "Лендинг фитнес-программы с тарифами.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2024, image: "dog/2.jpg" },
  { id: 3, title: "EduCourse Landing", description: "Презентация курса по веб-вёрстке.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2026, image: "dog/3.1.jpg" },
  { id: 4, title: "TravelRoute Landing", description: "Лендинг маршрутов по горным тропам.", category: "landing", technologies: ["HTML", "JavaScript"], rating: 3, year: 2023, image: "dog/4.jpg" },

  { id: 5, title: "BookShelf Shop", description: "Каталог книг с фильтрами и корзиной.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2025, image: "dog/5.jpg" },
  { id: 6, title: "TeaHouse Shop", description: "Магазин сортового чая и посуды.", category: "shop", technologies: ["HTML", "CSS"], rating: 4, year: 2024, image: "dog/6.jpg" },
  { id: 7, title: "GearHub Shop", description: "Витрина товаров для активного отдыха.", category: "shop", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "dog/7.jpg" },
  { id: 8, title: "CraftBox Shop", description: "Магазин подарочных наборов ручной работы.", category: "shop", technologies: ["CSS", "JavaScript"], rating: 3, year: 2023, image: "dog/8.jpg" },

  { id: 9, title: "TaskFlow App", description: "Приложение для планирования задач дня.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "dog/9.jpg" },
  { id: 10, title: "BudgetNote App", description: "Трекер личных расходов и категорий.", category: "app", technologies: ["HTML", "JavaScript", "React"], rating: 4, year: 2025, image: "dog/10.jpg" },
  { id: 11, title: "HabitPulse App", description: "Приложение для отслеживания привычек.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2024, image: "dog/11.jpg" },
  { id: 12, title: "FocusTimer App", description: "Таймер рабочих сессий и перерывов.", category: "app", technologies: ["CSS", "JavaScript"], rating: 3, year: 2023, image: "dog/12.jpg" }
];

let query = "";
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;

const searchInput = document.getElementById("project-search");
const clearSearchBtn = document.getElementById("clear-search");

function searchProjects(items, searchQuery = "") {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  if (!normalizedQuery) {
    return items;
  }

  return items.filter((project) => {
    const titleMatch = project.title.toLowerCase().includes(normalizedQuery);
    const descMatch = project.description.toLowerCase().includes(normalizedQuery);
    const techMatch = project.technologies.some((tech) =>
      tech.toLowerCase().includes(normalizedQuery)
    );
    return titleMatch || descMatch || techMatch;
  });
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-card");

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.title;
  img.classList.add("project-card_image");

  const title = document.createElement("h3");
  title.classList.add("project-card_title");
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.classList.add("project-card_desc");
  desc.textContent = project.description;

  const techList = document.createElement("div");
  techList.classList.add("project-card_techs");
  project.technologies.forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("tech-tag");
    tag.textContent = tech;
    techList.appendChild(tag);
  });

  const meta = document.createElement("p");
  meta.classList.add("project-card_meta");
  meta.textContent = `Рейтинг: ${project.rating}/5 • Год: ${project.year}`;

  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(desc);
  card.appendChild(techList);
  card.appendChild(meta);

  return card;
}

function renderProjects(items, currentLimit = 4) {
  const listEl = document.getElementById("projects-list");
  if (!listEl) return;

  listEl.textContent = "";
  const visibleItems = items.slice(0, currentLimit);

  visibleItems.forEach((project) => {
    listEl.appendChild(createProjectCard(project));
  });
}

function filterProjects(items, selectedCategory = "all") {
  if (selectedCategory === "all") return items;
  return items.filter((project) => project.category === selectedCategory);
}

function filterByTechnology(items, selectedTechnology = "all") {
  if (selectedTechnology === "all") return items;
  return items.filter((project) => project.technologies.includes(selectedTechnology));
}

function sortProjects(items, mode = "default") {
  const copy = [...items];

  switch (mode) {
    case "name-asc":
      copy.sort((a, b) => a.title.localeCompare(b.title, "ru"));
      return copy;
    case "name-desc":
      copy.sort((a, b) => b.title.localeCompare(a.title, "ru"));
      return copy;
    case "rating-desc":
      copy.sort((a, b) => b.rating - a.rating);
      return copy;
    case "year-desc":
      copy.sort((a, b) => b.year - a.year);
      return copy;
    case "default":
    default:
      return copy;
  }
}

function updateCounter(foundCount) {
  const counterEl = document.getElementById("count");
  if (!counterEl) return;

  const shownCount = Math.min(foundCount, limit);
  counterEl.textContent = `Найдено ${foundCount} из ${projects.length} (показано ${shownCount})`;
}

function updateEmptyState(filteredItems) {
  const emptyEl = document.getElementById("empty-state");
  const showMoreBtn = document.getElementById("show-more");

  const isEmpty = filteredItems.length === 0;
  if (emptyEl) {
    emptyEl.classList.toggle("hidden", !isEmpty);
  }
  if (showMoreBtn) {
    showMoreBtn.classList.toggle("hidden", limit >= filteredItems.length);
  }
}

function updateProjects() {
  const searched = searchProjects(projects, query);
  const byCategory = filterProjects(searched, category);
  const byTech = filterByTechnology(byCategory, technology);
  const sorted = sortProjects(byTech, sortBy);

  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}

function showMore() {
  limit += 4;
  updateProjects();
}

const categoryButtons = document.querySelectorAll(".filter-button");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const showMoreBtn = document.getElementById("show-more");

categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("is-selected"));
    btn.classList.add("is-selected");

    category = btn.dataset.category || "all";
    limit = 4;
    updateProjects();
  });
});

if (techSelect) {
  techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
  });
}

if (showMoreBtn) {
  showMoreBtn.addEventListener("click", showMore);
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    updateProjects();
  });
}

if (clearSearchBtn && searchInput) {
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects();
  });
}

// ==========================================
// ФОРМА ОБРАТНОЙ СВЯЗИ, ВАЛИДАЦИЯ И МАСКА +996
// ==========================================
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const emailInput = document.getElementById("contact-email");
const phoneInput = document.getElementById("contact-phone");
const serviceSelect = document.getElementById("contact-service");
const messageInput = document.getElementById("contact-message");
const agreementInput = document.getElementById("contact-agreement");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const phoneError = document.getElementById("phone-error");
const serviceError = document.getElementById("service-error");
const messageError = document.getElementById("message-error");
const agreementError = document.getElementById("agreement-error");

const messageCounter = document.getElementById("message-counter");
const formStatus = document.getElementById("form-status") || document.getElementById("form-feedback");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function showResult(input, errorEl, message) {
  if (errorEl) {
    errorEl.textContent = message;
  }
  if (input) {
    const hasError = message !== "";
    input.classList.toggle("invalid", hasError);
    input.classList.toggle("valid", !hasError);
    input.setAttribute("aria-invalid", String(hasError));
  }
  return message === "";
}

function clearValidationVisuals() {
  const pairs = [
    [nameInput, nameError],
    [emailInput, emailError],
    [phoneInput, phoneError],
    [serviceSelect, serviceError],
    [messageInput, messageError],
    [agreementInput, agreementError]
  ];

  pairs.forEach(([input, errorEl]) => {
    if (errorEl) errorEl.textContent = "";
    if (input) {
      input.classList.remove("invalid", "valid");
      input.removeAttribute("aria-invalid");
    }
  });
}

function validateName() {
  if (!nameInput) return true;
  const value = nameInput.value.trim();

  if (value.length < 2 || value.length > 50) {
    return showResult(nameInput, nameError, "Имя должно содержать от 2 до 50 символов.");
  }
  if (!nameRe.test(value)) {
    return showResult(nameInput, nameError, "Допускаются только буквы, пробел и дефис.");
  }
  return showResult(nameInput, nameError, "");
}

function validateEmail() {
  if (!emailInput) return true;
  const value = emailInput.value.trim();
  const valid = emailRe.test(value);
  return showResult(emailInput, emailError, valid ? "" : "Введите корректный email (например, student@example.com).");
}

function validatePhone() {
  if (!phoneInput) return true;
  const cleaned = phoneInput.value.trim().replace(/[\s()-]/g, "");
  const valid = phoneRe.test(cleaned);
  return showResult(phoneInput, phoneError, valid ? "" : "Введите номер в формате +996 (700) 123-456.");
}

function validateService() {
  if (!serviceSelect) return true;
  const valid = serviceSelect.value !== "";
  return showResult(serviceSelect, serviceError, valid ? "" : "Выберите услугу из списка.");
}

function validateMessage() {
  if (!messageInput) return true;
  const text = messageInput.value.trim();
  if (text.length < 10 || text.length > 500) {
    return showResult(messageInput, messageError, "Сообщение должно содержать от 10 до 500 символов.");
  }
  return showResult(messageInput, messageError, "");
}

function validateAgreement() {
  if (!agreementInput) return true;
  const valid = agreementInput.checked;
  return showResult(agreementInput, agreementError, valid ? "" : "Необходимо подтвердить согласие.");
}

function updateMessageCounter() {
  if (!messageInput || !messageCounter) return;
  messageCounter.textContent = `${messageInput.value.length} / 500`;
}

if (phoneInput) {
  phoneInput.addEventListener("input", () => {
    let digits = phoneInput.value.replace(/\D/g, "");

    if (digits.startsWith("996")) {
      digits = digits.slice(3);
    }
    digits = digits.slice(0, 9);

    let formatted = "";
    if (digits.length > 0) {
      formatted = `+996 (${digits.slice(0, 3)}`;
    }
    if (digits.length > 3) {
      formatted += `) ${digits.slice(3, 6)}`;
    }
    if (digits.length > 6) {
      formatted += `-${digits.slice(6, 9)}`;
    }

    phoneInput.value = formatted;
  });
}

if (messageInput) {
  messageInput.addEventListener("input", updateMessageCounter);
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const a = validateName();
    const b = validateEmail();
    const c = validatePhone();
    const e = validateService();
    const f = validateMessage();
    const g = validateAgreement();

    if (!(a && b && c && e && f && g)) {
      if (formStatus) {
        formStatus.textContent = "Проверьте выделенные поля и исправьте ошибки.";
      }
      return;
    }

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    console.log("Данные формы:", data);

    if (formStatus) {
      formStatus.textContent = "Заявка успешно отправлена (локальная проверка).";
    }

    contactForm.reset();
    clearValidationVisuals();
    updateMessageCounter();
  });
}

const orderButtons = document.querySelectorAll("[data-service]");

orderButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedService = btn.dataset.service || "";

    if (serviceSelect) {
      serviceSelect.value = selectedService;
      const optionText = serviceSelect.options[serviceSelect.selectedIndex]?.text || "";

      if (messageInput && optionText) {
        messageInput.value = `Здравствуйте! Интересует услуга: ${optionText}.`;
        updateMessageCounter();
      }
    }

    if (contactForm) {
      contactForm.scrollIntoView({ behavior: "smooth" });
    }
    if (nameInput) {
      nameInput.focus({ preventScroll: true });
    }
  });
});

updateMessageCounter();
updateProjects();

const orderButton = document.querySelectorAll("[data-service]");

orderButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const rawService = (btn.dataset.service || "").trim().toLowerCase();
    const cardTitle = btn.closest(".service-card")?.querySelector("h3")?.textContent?.trim() || "";

    let matchedValue = "";
    if (serviceSelect) {
      const options = Array.from(serviceSelect.options);
      const exactMatch = options.find((opt) => opt.value.toLowerCase() === rawService);
      if (exactMatch) {
        matchedValue = exactMatch.value;
      } else if (rawService.includes("land") || cardTitle.toLowerCase().includes("лендинг") || cardTitle.toLowerCase().includes("вёрст")) {
        matchedValue = "landing";
      } else if (rawService.includes("shop") || cardTitle.toLowerCase().includes("магазин")) {
        matchedValue = "shop";
      } else if (rawService.includes("app") || cardTitle.toLowerCase().includes("приложен") || cardTitle.toLowerCase().includes("интерактив")) {
        matchedValue = "app";
      }

      serviceSelect.value = matchedValue;
      serviceSelect.dispatchEvent(new Event("change", { bubbles: true }));
      if (typeof validateService === "function") {
        validateService();
      }
    }

    const serviceLabel = cardTitle || serviceSelect?.options[serviceSelect.selectedIndex]?.text?.trim() || "услугу";
    if (messageInput) {
      const formattedService = serviceLabel
        ? serviceLabel.charAt(0).toLowerCase() + serviceLabel.slice(1)
        : "услугу";
      messageInput.value = `Здравствуйте, хочу заказать ${formattedService}`;
      updateMessageCounter();
    }

    if (contactForm) {
      contactForm.scrollIntoView({ behavior: "smooth" });
    }
    if (nameInput) {
      nameInput.focus({ preventScroll: true });
    }
  });
});