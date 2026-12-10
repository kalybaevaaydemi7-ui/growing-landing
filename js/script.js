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
    {icon: "◈",title: "Лендинги",description: "Современные одностраничные сайты с понятной структурой."},
    { icon: "▦",title: "Адаптивная вёрстка",description: "Аккуратные интерфейсы для телефона, планшета и компьютера."},
    { icon: "⌘",title: "Интерактивность",description: "Кнопки, формы и динамические элементы — скоро на JavaScript."}]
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

// Добавляем четвёртую услугу через push()
developer.services.push({
  icon: "⚙",
  title: "Веб-приложения",
  description: "Разрабатываю интерактивные веб-приложения под ваши задачи."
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
  if (developer.isAvailable === true) {
    availabilityEl.textContent = "Открыт к новым проектам";
  } else {
    availabilityEl.textContent = "Сейчас не принимаю проекты";
  }
}

for (let i = developer.skills.length - 1; i >= 0; i--) {
  console.log(developer.skills[i]);
}

// 01. Function  sayHello()
function sayHello() {
  console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

// 02. Параметр и аргумент greet(name)
function greet(name) {
  console.log(`Привет, ${name}`);
}
greet("Айбек");
greet("Алина");

// 03. Несколько параметров calculateTotal()
function calculateTotal(price, quantity) {
  return price * quantity;
}
const total = calculateTotal(500, 3);
console.log(total); 

// 04. Возврат значения: calculateDiscount()
function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}
const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice); 

// 05. console.log() и return
function printNumber() {
  console.log(10);
}
function returnNumber() {
  return 10;
}
const a = printNumber();
const b = returnNumber();
console.log(a); // undefined
console.log(b); 

// 06. Область видимости: getDeveloperInfo()
function getDeveloperInfo() {
  const info = "Разработчик: " + developer.name;
  return info;
}
console.log(getDeveloperInfo());

// 07. Function Expression: getProjectCount
const getProjectCount = function () {
  return developer.projectsCount;
};
console.log(getProjectCount());

// 08. Arrow Function (стрелочные функции)
const getExperience = () => developer.monthsLearning;
console.log(getExperience());

// 09. Сравнение трёх способов
function first() {
  return "JavaScript";
}
const second = function () {
  return "JavaScript";
};
const third = () => "JavaScript";
console.log(first(), second(), third());
// Function Declaration всплывает (hoisting), поэтому доступен до строки объявления,
// а функции в const нельзя вызвать до инициализации (ReferenceError).

// 10. showSkills(skills)
function showSkills(skills) {
  for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
  }
}
showSkills(developer.skills);

// 11. createSkillTag(skill)
function createSkillTag(skill) {
  const span = document.createElement("span");
  span.classList.add("skill");
  span.textContent = skill;
  return span;
}

// 12. renderSkills(skills)
function renderSkills(skills) {
  const container = document.querySelector("#skills-list");
  if (!container) return;
  container.replaceChildren();
  for (let i = 0; i < skills.length; i++) {
    container.appendChild(createSkillTag(skills[i]));
  }
}

// 13. createServiceCard(service, index)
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

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(desc);
  card.appendChild(arrow);

  return card;
}

// 14. renderServices(services)
function renderServices(services) {
  const container = document.querySelector("#services-list");
  if (!container) return;
  container.replaceChildren();
  for (let i = 0; i < services.length; i++) {
    container.appendChild(createServiceCard(services[i], i));
  }
}

// 15. Вызов рендеринга и проверка обновления
renderSkills(developer.skills);
renderServices(developer.services);

// --- 1. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ ---
const themeBtn = document.querySelector("#theme-toggle") || document.querySelector(".theme-toggle");
console.log("Кнопка темы:", themeBtn);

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
console.log("Найдено вопросов FAQ:", questions.length);

for (const btn of questions) {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    if (!item) return;

    const isAlreadyOpen = item.classList.contains("active");

    // Закрываем все элементы перед открытием выбранного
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

    // Открываем выбранный, если он был закрыт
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

  if (reviewTextEl) {
    reviewTextEl.textContent = review.text;
  }
  if (authorNameEl) {
    authorNameEl.textContent = review.author;
  }
  if (reviewRoleEl && review.role) {
    reviewRoleEl.textContent = review.role;
  }
  if (reviewAvatarEl) {
    reviewAvatarEl.textContent = getInitials(review.author);
  }
  if (ratingEl) {
    // Без innerHTML: используем textContent и repeat()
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

  prevBtn.addEventListener("click", prevSlide);
  nextBtn.addEventListener("click", nextSlide);
renderSlide();

// ==========================================
// ЛАБОРАТОРНАЯ №12: МЕТОДЫ МАССИВОВ И ПОРТФОЛИО
// ==========================================

// Задание 01. Массив из 12 проектов (по 4 на landing, shop, app; rating 1..5, year — число)
const projects = [
  { id: 1, title: "Green Leaf Landing", description: "Промо-страница экологического сервиса.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2025, image: "dog/1.jpg" },
  { id: 2, title: "FitStart Landing", description: "Лендинг фитнес-программы с тарифами.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2024, image: "dog/2.jpg" },
  { id: 3, title: "EduCourse Landing", description: "Презентация курса по веб-вёрстке.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2026, image: "dog/dog.3.jpg" },
  { id: 4, title: "TravelRoute Landing", description: "Лендинг маршрутов по горным тропам.", category: "landing", technologies: ["HTML", "JavaScript"], rating: 3, year: 2023, image: "dog/4.jpg" },

  { id: 5, title: "BookShelf Shop", description: "Каталог книг с фильтрами и корзиной.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2025, image: "dog/5.img.jpg" },
  { id: 6, title: "TeaHouse Shop", description: "Магазин сортового чая и посуды.", category: "shop", technologies: ["HTML", "CSS"], rating: 4, year: 2024, image: "dog/6.jpg" },
  { id: 7, title: "GearHub Shop", description: "Витрина товаров для активного отдыха.", category: "shop", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "dog/7.jpg" },
  { id: 8, title: "CraftBox Shop", description: "Магазин подарочных наборов ручной работы.", category: "shop", technologies: ["CSS", "JavaScript"], rating: 3, year: 2023, image: "dog/8.jpg" },

  { id: 9, title: "TaskFlow App", description: "Приложение для планирования задач дня.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "dog/9.jpg" },
  { id: 10, title: "BudgetNote App", description: "Трекер личных расходов и категорий.", category: "app", technologies: ["HTML", "JavaScript", "React"], rating: 4, year: 2025, image: "dog/10.jpg" },
  { id: 11, title: "HabitPulse App", description: "Приложение для отслеживания привычек.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2024, image: "dog/11.jpg" },
  { id: 12, title: "FocusTimer App", description: "Таймер рабочих сессий и перерывов.", category: "app", technologies: ["CSS", "JavaScript"], rating: 3, year: 2023, image: "dog/12.jpg" }
];

// Задание 04. Массив названий всех проектов через map()
const projectTitles = projects.map((project) => project.title);
console.log("Названия проектов:", projectTitles);

// Задание 05. Поиск по ID через find() (существующий и отсутствующий ID)
const existingProject = projects.find((project) => project.id === 5);
const missingProject = projects.find((project) => project.id === 999);
console.log("Найден проект id=5:", existingProject);
console.log("Проект id=999:", missingProject);
// К missingProject нельзя сразу писать missingProject.title — при undefined будет TypeError

// Задание 06. Проверка технологии через some() и includes()
const hasReactProject = projects.some((project) => project.technologies.includes("React"));
const hasPythonProject = projects.some((project) => project.technologies.includes("Python"));
console.log("Есть ли проект с React:", hasReactProject);
console.log("Есть ли проект с Python:", hasPythonProject);

// Состояние приложения (задания 13 и 15)
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;

// Задание 07. Создание DOM-карточки без innerHTML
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

// Задание 08. Динамический вывод с лимитом
function renderProjects(items, currentLimit = 4) {
  const listEl = document.getElementById("projects-list");
  if (!listEl) return;

  listEl.textContent = "";
  const visibleItems = items.slice(0, currentLimit);

  visibleItems.forEach((project) => {
    const card = createProjectCard(project);
    listEl.appendChild(card);
  });
}

// Задание 09. Фильтрация по категории
function filterProjects(items, selectedCategory = "all") {
  if (selectedCategory === "all") {
    return items;
  }
  return items.filter((project) => project.category === selectedCategory);
}

// Задание 10. Фильтрация по технологии
function filterByTechnology(items, selectedTechnology = "all") {
  if (selectedTechnology === "all") {
    return items;
  }
  return items.filter((project) => project.technologies.includes(selectedTechnology));
}

// Задание 11. Сортировка копии массива через Spread + sort()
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

// Задание 12. Счётчик найденных и отображаемых проектов
function updateCounter(foundCount) {
  const counterEl = document.getElementById("count");
  if (!counterEl) return;

  const shownCount = Math.min(foundCount, limit);
  counterEl.textContent = `Найдено ${foundCount} из ${projects.length} (показано ${shownCount})`;
}

// Задание 14. Empty State и скрытие кнопки «Показать ещё»
function updateEmptyState(filteredItems) {
  const emptyEl = document.getElementById("empty-state");
  const showMoreBtn = document.getElementById("show-more");

  const isEmpty = filteredItems.length === 0;
  if (emptyEl) {
    emptyEl.classList.toggle("hidden", !isEmpty);
  }

  if (showMoreBtn) {
    const shouldHideBtn = limit >= filteredItems.length;
    showMoreBtn.classList.toggle("hidden", shouldHideBtn);
  }
}

// Задание 15. Единая функция обновления интерфейса
function updateProjects() {
  const byCategory = filterProjects(projects, category);
  const byTech = filterByTechnology(byCategory, technology);
  const sorted = sortProjects(byTech, sortBy);

  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}

// Задание 13. Увеличение лимита на 4
function showMore() {
  limit += 4;
  updateProjects();
}

// Подключение событий с обновлением общего состояния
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

// Начальная отрисовка после подключения обработчиков
updateProjects();

let query = "";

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

function updateProjects() {
  const searched = searchProjects(projects, query);
  const byCategory = filterProjects(searched, category);
  const byTech = filterByTechnology(byCategory, technology);
  const sorted = sortProjects(byTech, sortBy);

  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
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
const formStatus = document.getElementById("form-status");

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
    if (errorEl) {
      errorEl.textContent = "";
    }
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

updateProjects();
