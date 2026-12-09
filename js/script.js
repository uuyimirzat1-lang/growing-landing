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
  { icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
  { icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
  { icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
];
console.log(developer.services[0].title);
console.log(developer.services.length);

developer.services.push({
  icon: "⚙",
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
  arrow.textContent = "↗";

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
  arrow.textContent = "↗";

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(arrow);

  // ЗАДАНИЕ 14: Кнопка Заказать
  const orderBtn = document.createElement("button");
  orderBtn.type = "button";
  orderBtn.classList.add("order-btn");
  orderBtn.textContent = "Заказать";

  // Привязываем услугу к select: 0=Лендинг, 1=Магазин, 2=Приложение, 3=Дизайн
  const serviceValues = ["landing", "shop", "app", "design"];
  orderBtn.dataset.service = serviceValues[index] || "landing";

  card.appendChild(orderBtn);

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
  themeBtn.textContent = isDark ? "☀" : "☾";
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
  button.setAttribute("aria-axpended", String(isOpen));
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
let query = "";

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

function searchProjects(projectsArray, query = "") {
  query = query.trim().toLowerCase();
  return projectsArray.filter(project =>
    project.title.toLowerCase().includes(query) ||
    project.description.toLowerCase().includes(query) ||
    project.technologies.some(tech =>
      tech.toLowerCase().includes(query))
  );
}


function updateProjects() {
let result = projects;
result = filterProjects(result, category);
result = filterByTechnology(result, technology);
result = searchProjects(result, query);
result = sortProjects(result, sortBy);
renderProjects(result, limit);
updateCounter(result.length);
updateEmptyState(result);
}



const categoryBtns = document.querySelectorAll(".category");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const showMoreBtn = document.getElementById("show-more");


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

showMoreBtn.addEventListener("click", showMore);



updateProjects();

//13//
const searchInput = document.querySelector("#project-search");
const clearSearchBtn = document.querySelector("#clear-search");

searchInput.addEventListener("input", () => {
  query = searchInput.value.trim();
  limit = 4;
  updateProjects();
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  query = "";
  limit = 4;
  updateProjects();
  searchInput.focus();
});


// ===== ЛАБА 13: ЗАДАНИЯ 6-14 - ФОРМА =====
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceInput = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreeInput = document.querySelector("#contact-agreement");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreeError = document.querySelector("#agreement-error");
const msgCount = document.querySelector("#message-count");
const formFeedback = document.querySelector("#form-feedback");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function showResult(input, error, message) {
  error.textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "");
  input.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}
// ЗАДАНИЕ 8: Имя
function validateName() {
  const v = nameInput.value.trim();
  let m = "";
  if (v.length < 2 || v.length > 50) m = "Имя должно быть от 2 до 50 символов";
  else if (!nameRe.test(v)) m = "Только буквы, пробел и дефис";
  return showResult(nameInput, nameError, m);
}
// ЗАДАНИЕ 9: Email
function validateEmail() {
  return showResult(emailInput, emailError, emailRe.test(emailInput.value.trim()) ? "" : "Введите корректный email");
}
// ЗАДАНИЕ 10: Телефон
function validatePhone() {
  const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
  return showResult(phoneInput, phoneError, phoneRe.test(phone) ? "" : "Введите номер +996 (XXX) XXX-XXX");
}
// ЗАДАНИЕ 12: Услуга и сообщение
function validateService() {
  return showResult(serviceInput, serviceError, serviceInput.value ? "" : "Выберите услугу");
}
function validateMessage() {
  const v = messageInput.value.trim();
  return showResult(messageInput, messageError, (v.length >= 10 && v.length <= 500) ? "" : "Сообщение от 10 до 500 символов");
}
function validateAgreement() {
  agreeError.textContent = agreeInput.checked ? "" : "Подтвердите согласие";
  return agreeInput.checked;
}
// ЗАДАНИЕ 11: Маска телефона
phoneInput.addEventListener("input", () => {
  let digits = phoneInput.value.replace(/\D/g, "");
  if (digits.startsWith("996")) digits = digits.slice(3);
  if (digits.startsWith("0")) digits = digits.slice(1);
  digits = digits.slice(0, 9);
  let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
  if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
  phoneInput.value = result;
  validatePhone();
});
// ЗАДАНИЕ 12: Счётчик
messageInput.addEventListener("input", () => {
  msgCount.textContent = `${messageInput.value.length} / 500`;
  validateMessage();
});
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
serviceInput.addEventListener("change", validateService);
agreeInput.addEventListener("change", validateAgreement);

// ЗАДАНИЕ 7 + 13: Отправка
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const a = validateName(), b = validateEmail();
  const c = validatePhone(), e = validateService();
  const f = validateMessage(), g = validateAgreement();
  if (!(a && b && c && e && f && g)) return;
  const data = Object.fromEntries(new FormData(form));
  console.log(data);
  formFeedback.textContent = "Сообщение успешно отправлено! Мы свяжемся с вами.";
  form.reset();
  msgCount.textContent = "0 / 500";
  [nameInput, emailInput, phoneInput, serviceInput, messageInput].forEach(i => i.classList.remove("valid", "invalid"));
  [nameError, emailError, phoneError, serviceError, messageError, agreeError].forEach(el => el.textContent = "");
});


// ЗАДАНИЕ 14: Кнопки Заказать - добавляем к готовым карточкам
const serviceValues = ["landing", "shop", "app", "design"];
document.querySelectorAll(".service-card").forEach((card, index) => {
  // Чтобы не было дублей, если уже есть кнопка - не добавляем
  if (card.querySelector(".order-btn")) return;
  const orderBtn = document.createElement("button");
  orderBtn.type = "button";
  orderBtn.classList.add("order-btn");
  orderBtn.textContent = "Заказать";
  orderBtn.dataset.service = serviceValues[index] || "landing";
  card.appendChild(orderBtn);
});
// ЗАДАНИЕ 14: Кнопки Заказать
document.querySelectorAll(".order-btn").forEach(btn => btn.addEventListener("click", () => {
  serviceInput.value = btn.dataset.service;
  validateService();
  document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
  nameInput.focus();
}));