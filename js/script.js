const developer = {
  name: "Мирзат Сатарова",
  position: "Frontend Developer",
  age: 17,
  projectCount: 2,
  monthsLearning: 4,
  isAvailable: true,
  contacts: {
    email: "mirzaat0909@gmail.com",
    phone: "+996 555 000 000",
    city: "Бишкек"
  },
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"]
};




console.log(typeof developer.name);
console.log(typeof developer.projectCount);
console.log(typeof developer.age);
console.log(typeof developer.isAvailable);

console.log("Имя: " + developer["name"]);
console.log("Город: " + developer["contacts"]["city"]);

console.log("Проектов: " + developer.projectCount);
console.log("typeof isAvailable: " + typeof developer.isAvailable);
console.log("Email: " + developer.contacts.email);
console.log("developer.email: " + developer.email);

console.log("профессия: " + developer.position);
developer["position"] = "JavaScript Developer";
developer["projectCount"] = 5;
developer["monthsLearning"] = 8;

console.log("Новая профессия: " + developer["position"]);
console.log("projectCount: " + developer["projectCount"]);
console.log("monthsLearning: " + developer["monthsLearning"]);

developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";

console.log("status: " + developer.status);
console.log("telegram: " + developer.contacts.telegram);
console.log("portfolioUrl in developer: " + ("portfolioUrl" in developer));
console.log("email in contacts: " + ("email" in developer.contacts));
console.log("contacts in contacts: " + ("contacts" in developer.contacts));


developer.middleName = undefined;
console.log("middleName in developer: " + ("middleName" in developer));
console.log("middleName === undefined: " + (developer.middleName === undefined));

developer.contacts.telegram = null;
console.log("telegram in contacts: " + ("telegram" in developer.contacts));
console.log("telegram: " + developer.contacts.telegram);


developer.tempNote = "Временная запись";
delete developer.tempNote;
console.log("tempNote in developer: " + ("tempNote" in developer));
console.log("tempNote: " + developer.tempNote);


document.querySelector("#developer-name").textContent = developer.name;
document.querySelector("#developer-position").textContent = developer.position;
document.querySelector("#developer-city").textContent = developer.contacts.city;
document.querySelector("#developer-email").textContent = developer.contacts.email;
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;
console.log("typeof projectCount: " + typeof developer.projectCount);



//9//

console.log("typeof []: " + typeof []);

console.log("Первый навык: " + developer.skills[0]);
console.log("Третий навык: " + developer.skills[2]);
console.log("Последний навык: " + developer.skills[developer.skills.length - 1]);

const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было: " + oldSkill + ", стало: " + developer.skills[2]);
developer.skills[2] = "JavaScript";

document.querySelector("#skills-count").textContent = developer.skills.length;

const newLength = developer.skills.push("React");
console.log("Новая длина: " + newLength);
console.log("Добавленный элемент: " + developer.skills[developer.skills.length - 1]);

const removedSkill = developer.skills.pop();
console.log("Удалён: " + removedSkill);
document.querySelector("#skills-count").textContent = developer.skills.length;



for (let i = 0; i < developer.skills.length; i++) {
  console.log("for: " + i + " — " + developer.skills[i]);
}

let w = 0;
while (w < developer.skills.length) {
  console.log("while: " + developer.skills[w]);
  w++;
}

for (const skill of developer.skills) {
  console.log("for...of: " + skill);
}

const skillsList = document.querySelector("#skills-list");
for (let i = 0; i < developer.skills.length; i++) {
  const badge = document.createElement("span");
  badge.classList.add("skill-badge");
  badge.textContent = developer.skills[i];
  skillsList.appendChild(badge);
}

developer.services = [
  { value: "landing", icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
  { value: "responsive", icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
  { value: "interactive", icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
];
console.log(developer.services[0].title);
console.log(developer.services.length);

developer.services.push({
  value: "webapp",
  icon: "⚙️",
  title: "Веб-приложения",
  description: "Разработка интерактивных веб-приложений."
});
console.log("Услуг: " + developer.services.length);

const servicesList = document.querySelector("#services-list");

for (let i = 0; i < developer.services.length; i++) {
  const service = developer.services[i];

  const card = document.createElement("article");
  card.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(i + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const description = document.createElement("p");
  description.textContent = service.description;

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗️";

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(arrow);

  servicesList.appendChild(card);
}

document.querySelector("#stat-skills").textContent = developer.skills.length;




//10//

 function sayHello () {
  console.log ("Привет, Growing Landing!");
 }
 sayHello();
 sayHello();
 
function greet(name) {
  console.log("Привет," + name + "!")
}

greet("Айбек");
greet("Алина");

function calculateTotal(price, quantity) {
  const total = price * quantity;
  return total;
}

console.log(calculateTotal(500,3));


function calculateDiscount(price, percent) {
  const finalPrice = price - (price * percent / 100);
  return finalPrice;
}

const finalPrice = calculateDiscount (1000, 15);
console.log(finalPrice);


function printNumber() {
  console.log ("10");
}
function returnNumber() {
  return 10;
}

const a = printNumber();
const b = returnNumber();
console.log(a);
console.log(b);


function getDeveloperInfo () {
  const info = developer.name;
  return info;
}

console.log(getDeveloperInfo());


const getProjectCount = function() {
  return developer.projectCount;
}
console.log(getProjectCount());

const getExperience = () => developer.monthsLearning;
console.log(getExperience());



const uuu = "JavaScript"
function first() {
  return uuu;
}
const second = function() {
  return uuu;
}
const third = () => uuu;
console.log(first(), second(), third());


function showSkills(skills) {
for (let i = 0; i < skills.length; i++) {
  console.log(skills [i]);
}
}
showSkills(developer.skills);

function createSkillTag(skill) {
  const tag = document.createElement("span");
  tag.classList.add("skill-badge");
  tag.textContent = skill;
  return tag;
}
function renderSkills(skills) {
  const container = document.querySelector("#skills-list");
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

  const description = document.createElement("p");
  description.textContent = service.description;

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗️";

  // Лаб. №13, задание 14: кнопка «Заказать» хранит услугу в data-service
  const orderBtn = document.createElement("button");
  orderBtn.type = "button";
  orderBtn.classList.add("order-btn");
  orderBtn.dataset.service = service.value;
  orderBtn.textContent = "Заказать";
  orderBtn.addEventListener("click", () => orderService(orderBtn));

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(orderBtn);
  card.appendChild(arrow);

  return card;
}

function renderServices(services) {
  const container = document.querySelector("#services-list");
  container.replaceChildren();
  for (let i = 0; i < services.length; i++) {
    container.appendChild(createServiceCard(services[i], i));
  }
}

renderSkills(developer.skills);
renderServices(developer.services);

developer.services[3].title = "Веб-приложения под ключ";
renderServices(developer.services);

// 10 //

// 11// 
const themeBtn = document.querySelector(".theme-toggle");
console.log(themeBtn);
themeBtn.addEventListener("click", (event) => {
  console.log(event.type, event.target);
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "☀️" : "☾";
  themeBtn.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
  themeBtn.setAttribute("aria-pressed", String(isDark));
});

const faqQuestions = document.querySelectorAll(".faq-question");
console.log(faqQuestions.length);
for(const question of faqQuestions) {
  console.log(question.textContent);
}

function setFaqState(item, isOpen) {
  const button = item.querySelector(".faq-question");
  item.classList.toggle("active", isOpen);
  button.setAttribute("aria-expanded", String(isOpen));
  button.querySelector("span").textContent = isOpen? "-" : "+";
}

for(const button of faqQuestions) {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const wasOpen = item.classList.contains("active");

    for (const other of document.querySelectorAll(".faq-item")) {
      setFaqState(other, false);
    }
    if(!wasOpen) {
      setFaqState(item, true);
    }
  });
}



const reviews = [{ 
  text:"Мне понравилась структура страницы. Все понятно и легко читается на телефоне. Cайт работает быстро ничего не ломается. ",
  author:"Мээрим Р.",
  rating:5
},
{
  text:"Сайт сразу произвел впечатление: чистый дизайн, аккуратные отступы и приятные фиолетовые акценты.",
  author:"Аяра С.",
  rating:4
},
{
  text:"Люблю когда у сайта есть характер. Здесь он есть: акцентные цвета, аккуратные карточки и плавные переходы.",
  author:"Сайкал С.",
  rating:5
}];
let currentIndex=0;
console.log(reviews[currentIndex]);


const reviewTextEl = document.querySelector("#review-text");
const reviewAuthorEl = document.querySelector("#review-author");
const reviewAvatarEl = document.querySelector(".review-avatar");
const reviewStarsEl = document.querySelector(".review-stars");
const reviewCounterEl = document.querySelector("#review-counter");

function renderSlide() {
  const review = reviews[currentIndex];

  reviewTextEl.textContent = "«" + review.text + "»";
  reviewAuthorEl.textContent = review.author;
  reviewAvatarEl.textContent = review.author.split(" ").map(word => word[0]).join("");
  reviewStarsEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  reviewCounterEl.textContent =
    String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

document.querySelector("#prev-review").addEventListener("click", prevSlide);
document.querySelector("#next-review").addEventListener("click", nextSlide);

renderSlide();


// 12
const projects = [
    {
        id: 1,
        title: "ArchiSpace",
        description: "Современный сайт архитектурной студии с минималистичным дизайном.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/archispace.jpg"
    },
    {
        id: 2,
        title: "PureSkin",
        description: "Сайт косметического бренда с каталогом уходовой продукции.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2025,
        image: "images/pureskin.jpg"
    },
    {
        id: 3,
        title: "Horizon Travel",
        description: "Лендинг туристической компании с направлениями для путешествий.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/horizon.jpg"
    },
    {
        id: 4,
        title: "Pixel Studio",
        description: "Сайт креативной студии с презентацией услуг и работ.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2024,
        image: "images/pixel.jpg"
    },

   
    {
        id: 5,
        title: "Bag Boutique",
        description: "Интернет-магазин стильных сумок и аксессуаров.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/bags.jpg"
    },
    {
        id: 6,
        title: "Book Haven",
        description: "Онлайн-магазин книг с удобным каталогом.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2025,
        image: "images/books.jpg"
    },
    {
        id: 7,
        title: "Sneaker Zone",
        description: "Магазин современной обуви с интерактивным интерфейсом.",
        category: "shop",
        technologies: ["HTML", "CSS", "React"],
        rating: 5,
        year: 2026,
        image: "images/sneakers.jpg"
    },
    {
        id: 8,
        title: "Femme Fashion",
        description: "Интернет-магазин женской одежды.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2025,
        image: "images/fashion.jpg"
    },

  
    {
        id: 9,
        title: "GeoWorld",
        description: "Приложение для изучения географии и интересных мест мира.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/geoworld.jpg"
    },
    {
        id: 10,
        title: "Weather & Style",
        description: "Приложение с информацией о погоде и рекомендациями.",
        category: "app",
        technologies: ["HTML", "CSS", "React"],
        rating: 5,
        year: 2026,
        image: "images/weather-style.jpg"
    },
    {
        id: 11,
        title: "TimeWise",
        description: "Приложение для планирования времени и задач.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/timewise.jpg"
    },
    {
        id: 12,
        title: "Recipe Collection",
        description: "Приложение с коллекцией рецептов и блюд.",
        category: "app",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2024,
        image: "images/recipes.jpg"
    }
];

const titles = projects.map(p => p.title);
console.log("Названия проектов:", titles);

const foundProject = projects.find(p => p.id === 2);
console.log("Найден проект с ID 2:", foundProject);

const notFoundProject = projects.find(p => p.id === 999);
console.log("Проект с ID 999:", notFoundProject); 
if (notFoundProject) {
    console.log(notFoundProject.title);
}

const hasReact = projects.some(p => p.technologies.includes("React"));
console.log("Есть проекты с React:", hasReact); 

const hasAngular = projects.some(p => p.technologies.includes("Angular"));
console.log("Есть проекты с Angular:", hasAngular); 


function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const imageWrapper = document.createElement("div");
    imageWrapper.classList.add("project-image-wrapper");

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title;
    img.classList.add("project-image");

    const categoryBadge = document.createElement("span");
    categoryBadge.classList.add("project-category");
    const categoryNames = {
        landing: "Лендинг",
        shop: "Магазин",
        app: "Приложение"
    };
    categoryBadge.textContent = categoryNames[project.category] || project.category;

    imageWrapper.appendChild(img);
    imageWrapper.appendChild(categoryBadge);

    const content = document.createElement("div");
    content.classList.add("project-content");

    const title = document.createElement("h3");
    title.classList.add("project-card__title");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.classList.add("project-card__desc");
    desc.textContent = project.description;

    const techList = document.createElement("div");
    techList.classList.add("project-card__techs");

    project.technologies.forEach(tech => {
        const tag = document.createElement("span");
        tag.classList.add("tech-tag");
        tag.textContent = tech;
        techList.appendChild(tag);
    });

    const footer = document.createElement("div");
    footer.classList.add("project-footer");

    const rating = document.createElement("span");
    rating.classList.add("project-rating");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);

    const year = document.createElement("span");
    year.classList.add("project-year");
    year.textContent = project.year;

    footer.appendChild(rating);
    footer.appendChild(year);

    content.appendChild(title);
    content.appendChild(desc);
    content.appendChild(techList);
    content.appendChild(footer);

    card.appendChild(imageWrapper);
    card.appendChild(content);

    return card;
}

function renderProjects(projectsArray, limit = 4) {
    const list = document.getElementById("projects-list");
    list.textContent = ""; 

    const visibleProjects = projectsArray.slice(0, limit);

    visibleProjects.forEach(project => {
        const card = createProjectCard(project);
        list.appendChild(card);
    });
}


function filterProjects(projectsArray, category = "all") {
    if (category === "all") {
        return projectsArray;
    }
    return projectsArray.filter(project => project.category === category);
}


function filterByTechnology(projectsArray, technology = "all") {
    if (technology === "all") {
        return projectsArray;
    }
    return projectsArray.filter(project =>
        project.technologies.some(tech =>
            tech.toLowerCase().includes(technology.toLowerCase())
        )
    );
}


function sortProjects(projectsArray, sortBy = "default") {
    const result = [...projectsArray];

    switch (sortBy) {
        case "name-asc": // По названию (A -> Z)
            result.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case "name-desc": // По названию (Z -> A)
            result.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case "rating-desc": // По рейтингу (высокий -> низкий)
            result.sort((a, b) => b.rating - a.rating);
            break;
        case "year-desc": // По году (новые -> старые)
            result.sort((a, b) => b.year - a.year);
            break;
        default:
            break;
    }

    return result;
}


let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
let query = ""; // Лаб. №13: строка поиска

function updateCounter(count) {
    const counter = document.getElementById("count");
    const shown = Math.min(count, limit);
    counter.textContent = `Показано ${shown} из ${count} (всего: ${projects.length})`;
}


function updateEmptyState(filteredProjects) {
    const emptyState = document.getElementById("empty-state");
    const showMoreBtn = document.getElementById("show-more");

    const isEmpty = filteredProjects.length === 0;
    emptyState.classList.toggle("hidden", !isEmpty);

    showMoreBtn.classList.toggle("hidden", limit >= filteredProjects.length);
}

function showMore() {
    limit += 4;
    updateProjects();
}


// ---------- Лаб. №13: поиск по title, description и technologies ----------
function searchProjects(projectsArray, query = "") {
    query = query.trim().toLowerCase();
    if (query === "") {
        return projectsArray; // пустой запрос — все проекты
    }
    return projectsArray.filter(
        (project) =>
            project.title.toLowerCase().includes(query) ||
            project.description.toLowerCase().includes(query) ||
            project.technologies.some((tech) => tech.toLowerCase().includes(query))
    );
}


// ---------- Единое обновление: поиск + категория + технология + сортировка ----------
function updateProjects() {
    let result = searchProjects(projects, query);      // 0. поиск
    result = filterProjects(result, category);         // 1. категория
    result = filterByTechnology(result, technology);   // 2. технология
    result = sortProjects(result, sortBy);             // 3. сортировка
    renderProjects(result, limit);                     // 4. карточки
    updateCounter(result.length);                      // 5. счётчик
    updateEmptyState(result);                          // 6. Empty State и «Показать ещё»
}


const categoryBtns = document.querySelectorAll(".category");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const showMoreBtn = document.getElementById("show-more");
const searchInput = document.getElementById("project-search1");
const clearSearchBtn = document.getElementById("clear-search1");


categoryBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        categoryBtns.forEach(b => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        category = btn.dataset.category;
        limit = 4;
        updateProjects();
    });
});

techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
});

searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    updateProjects();
});

clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects(); // событие input при value = "" не срабатывает, обновляем вручную
    searchInput.focus();
});

showMoreBtn.addEventListener("click", showMore);

updateProjects();

console.log("Поиск 'react':", searchProjects(projects, " REACT ").map(p => p.title));
console.log("Поиск 'zzz':", searchProjects(projects, "zzz").length); // 0
console.log("Исходный массив не изменён:", projects.length === 12);



// ============================================================
// ЛАБОРАТОРНАЯ №13. Форма, RegExp, валидация, маска телефона
// ============================================================

// ---------- Элементы формы ----------
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const emailInput = document.getElementById("contact-email");
const phoneInput = document.getElementById("contact-phone");
const serviceSelect = document.getElementById("contact-service");
const messageInput = document.getElementById("contact-message");
const agreeInput = document.getElementById("contact-agree");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const phoneError = document.getElementById("phone-error");
const serviceError = document.getElementById("service-error");
const messageError = document.getElementById("message-error");
const agreeError = document.getElementById("agree-error");

const messageLength = document.getElementById("message-length");
const formFeedback = document.getElementById("form-feedback");

// Регулярные выражения
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// ---------- Показ результата проверки ----------
// message = "" означает, что ошибки нет. Возвращает true, если поле корректно.
function showResult(input, errorEl, message) {
    errorEl.textContent = message;
    input.classList.toggle("is-invalid", message !== "");
    input.classList.toggle("is-valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

// Сброс оформления поля после успешной отправки
function clearResult(input, errorEl) {
    errorEl.textContent = "";
    input.classList.remove("is-invalid", "is-valid");
    input.removeAttribute("aria-invalid");
}

// ---------- Имя ----------
function validateName() {
    const name = nameInput.value.trim();
    let message = "";

    if (name === "") {
        message = "Введите имя";
    } else if (name.length < 2) {
        message = "Имя должно содержать минимум 2 символа";
    } else if (name.length > 50) {
        message = "Имя не должно превышать 50 символов";
    } else if (!nameRe.test(name)) {
        message = "Разрешены только буквы, пробел и дефис";
    }
    return showResult(nameInput, nameError, message);
}

// ---------- Email ----------
function validateEmail() {
    const email = emailInput.value.trim();
    let message = "";

    if (email === "") {
        message = "Введите email";
    } else if (!emailRe.test(email)) {
        message = "Введите корректный email, например student@example.com";
    }
    return showResult(emailInput, emailError, message);
}

// ---------- Телефон ----------
function validatePhone() {
    // убираем пробелы, скобки и дефисы, затем проверяем +996 и 9 цифр
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    let message = "";

    if (phone === "") {
        message = "Введите номер телефона";
    } else if (!phoneRe.test(phone)) {
        message = "Введите номер в формате +996 и 9 цифр";
    }
    return showResult(phoneInput, phoneError, message);
}

// ---------- Маска телефона: +996 (700) 123-456 ----------
function formatPhone(rawValue) {
    let digits = rawValue.replace(/\D/g, ""); // 1. только цифры

    // 2. убираем код страны, если он уже есть (маска или вставка полного номера)
    if (rawValue.trim().startsWith("+996") || (digits.startsWith("996") && digits.length > 9)) {
        digits = digits.slice(3);
    } else if (digits.length === 10 && digits.startsWith("0")) {
        digits = digits.slice(1); // вставили номер вида 0700123456
    }

    digits = digits.slice(0, 9); // 3. национальная часть — максимум 9 цифр

    // 4. собираем строку по мере ввода
    let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}

phoneInput.addEventListener("input", () => {
    phoneInput.value = formatPhone(phoneInput.value);
});

// ---------- Услуга, сообщение, согласие ----------
function validateService() {
    const message = serviceSelect.value === "" ? "Выберите услугу" : "";
    return showResult(serviceSelect, serviceError, message);
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    let message = "";

    if (length < 10) {
        message = "Сообщение должно содержать минимум 10 символов";
    } else if (length > 500) {
        message = "Сообщение не должно превышать 500 символов";
    }
    return showResult(messageInput, messageError, message);
}

function validateAgreement() {
    const message = agreeInput.checked ? "" : "Необходимо согласие на обработку данных";
    return showResult(agreeInput, agreeError, message);
}

// Счётчик фактической длины сообщения (0–500)
function updateMessageLength() {
    messageLength.textContent = messageInput.value.length;
}

messageInput.addEventListener("input", updateMessageLength);

// Проверка отдельного поля, когда пользователь с него ушёл
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
phoneInput.addEventListener("blur", validatePhone);
messageInput.addEventListener("blur", validateMessage);
serviceSelect.addEventListener("change", validateService);
agreeInput.addEventListener("change", validateAgreement);

// Когда пользователь снова начинает вводить данные, старое сообщение скрываем
contactForm.addEventListener("input", () => {
    formFeedback.textContent = "";
    formFeedback.classList.remove("success", "error");
});

// ---------- Отправка формы: один общий обработчик ----------
let lastAutoMessage = ""; // последний автотекст из кнопки «Заказать»

contactForm.addEventListener("submit", (event) => {
    event.preventDefault(); // страница не перезагружается

    // Вызываем все функции отдельно, чтобы ошибки всех полей показались одновременно
    const isName = validateName();
    const isEmail = validateEmail();
    const isPhone = validatePhone();
    const isService = validateService();
    const isMessage = validateMessage();
    const isAgree = validateAgreement();

    if (!(isName && isEmail && isPhone && isService && isMessage && isAgree)) {
        formFeedback.classList.remove("success");
        formFeedback.classList.add("error");
        formFeedback.textContent = "Исправьте ошибки в форме и попробуйте снова.";
        return; // при ошибке форму не очищаем
    }

    // Данные формы: ключи берутся из атрибутов name
    const data = Object.fromEntries(new FormData(contactForm));
    data.name = data.name.trim();
    data.email = data.email.trim();
    data.phone = data.phone.replace(/[\s()-]/g, ""); // +996700123456
    data.message = data.message.trim();
    data.agree = agreeInput.checked;
    console.log("Данные формы (тестовые, без сервера):", data);

    // Локальное подтверждение вместо отправки на сервер
    formFeedback.classList.remove("error");
    formFeedback.classList.add("success");
    formFeedback.textContent = `Спасибо, ${data.name}! Заявка принята (локально, без отправки на сервер).`;

    // Очистка формы, стилей, ошибок и счётчика
    contactForm.reset();
    clearResult(nameInput, nameError);
    clearResult(emailInput, emailError);
    clearResult(phoneInput, phoneError);
    clearResult(serviceSelect, serviceError);
    clearResult(messageInput, messageError);
    clearResult(agreeInput, agreeError);
    updateMessageLength();
    lastAutoMessage = "";
});

// ---------- Кнопки «Заказать» в карточках услуг ----------
function orderService(button) {
    serviceSelect.value = button.dataset.service; // значение совпадает с option.value
    if (serviceSelect.classList.contains("is-invalid")) validateService();

    // Подставляем текст, только если сообщение пустое или в нём наш прошлый автотекст
    const optionText = serviceSelect.options[serviceSelect.selectedIndex].text;
    if (messageInput.value.trim() === "" || messageInput.value === lastAutoMessage) {
        lastAutoMessage = `Здравствуйте! Хочу заказать: ${optionText}.`;
        messageInput.value = lastAutoMessage;
        updateMessageLength();
        if (messageInput.classList.contains("is-invalid")) validateMessage();
    }

    contactForm.scrollIntoView({ behavior: "smooth" });
    nameInput.focus({ preventScroll: true });
}

console.log("Лабораторная №13: форма и поиск подключены");
