import { initTheme } from "./theme.js";
initTheme();

console.log('Growing Landing: JavaScript подключён');

const fullName = 'Мирзат Сатарова';
const profession = 'Веб-разработчик';
let city = 'Бишкек';
let age = 17;
const isStudent = true;
const description = 'Изучаю веб-разработку и создаю проект Growing Landing.';

document.querySelector('#profile-title').textContent = fullName;
document.querySelector('#profile-profession').textContent = profession;
document.querySelector('#profile-city').textContent = city;
document.querySelector('#profile-age').textContent = age;
document.querySelector('#profile-student').textContent = isStudent;
document.querySelector('#profile-description').textContent = description;

console.log('Имя: ' + fullName);
console.log('Профессия: ' + profession);
console.log('Возраст: ' + age);
console.log('Студент: ' + isStudent);

const completedProjects = 5;
const newProjects = 2;
const learningMonths = 2;
const plannedProjects = 10;
const hoursPerProject = 12;

console.log('Завершено проектов: ' + completedProjects);
console.log('Добавлено новых: ' + newProjects);

const totalProjects = completedProjects + newProjects;
console.log('Всего проектов: ' + totalProjects);

const projectsLeft = plannedProjects - totalProjects;
console.log('Осталось до цели: ' + projectsLeft);

const totalHours = totalProjects * hoursPerProject;
console.log('Часов на все проекты: ' + totalHours);

const averagePerMonth = totalProjects / learningMonths;
console.log('Среднее за ' + learningMonths + ' месяцев: ' + averagePerMonth);

const remainder = totalProjects % 2;
console.log('Остаток от деления ' + totalProjects + ' на 2: ' + remainder);

let counter = 5;
counter += 2;
console.log('После += 2: ' + counter);
counter -= 1;
console.log('После -= 1: ' + counter);
counter++;
console.log('После ++: ' + counter);
counter--;
console.log('После --: ' + counter);

const numberFromString = Number('5') + 2;
const stringFromNumber = String(7) + 1;
console.log("Number('5') + 2: " + numberFromString);
console.log('String(7) + 1: ' + stringFromNumber);

document.querySelector('#stat-completed').textContent = completedProjects;
document.querySelector('#stat-new').textContent = newProjects;
document.querySelector('#stat-total').textContent = totalProjects;
document.querySelector('#stat-left').textContent = projectsLeft;
document.querySelector('#stat-hours').textContent = totalHours;
document.querySelector('#stat-average').textContent = averagePerMonth;
document.querySelector('#stat-remainder').textContent = remainder;
document.querySelector('#stat-number').textContent = numberFromString;
document.querySelector('#stat-string').textContent = stringFromNumber;

const projectName = 'Growing Landing';

const nameLength = fullName.length;
const projectUpper = projectName.toUpperCase();
const professionLower = profession.toLowerCase();

console.log('Длина имени: ' + nameLength);
console.log('Название проекта: ' + projectUpper);
console.log('Профессия: ' + professionLower);

const sentenceConcat = 'Меня зовут ' + fullName + '. Я ' + professionLower + '.';
const sentenceTemplate = `Я ${fullName}, работаю над проектом ${projectName} в городе ${city}.`;

console.log('Конкатенация: ' + sentenceConcat);
console.log('Шаблонная строка: ' + sentenceTemplate);

const professionLabel = document.querySelector('#profession-label');
console.log('Текст до изменения: ' + professionLabel.textContent);
professionLabel.textContent = 'Профессия';

document.querySelector('#text-project').textContent = projectUpper;
document.querySelector('#text-length').textContent = nameLength;
document.querySelector('#sentence-concat').textContent = sentenceConcat;
document.querySelector('#sentence-template').textContent = sentenceTemplate;

console.log('typeof имени: ' + typeof fullName);
console.log('typeof возраста: ' + typeof age);
console.log('typeof статуса: ' + typeof isStudent);

console.log("'5' + 2: " + ("5" + 2));
console.log("Number('5') + 2: " + (Number("5") + 2));
console.log("Number('Привет'): " + Number('Привет'));

document.querySelector('#type-name').textContent = 'typeof имени: ' + typeof fullName;
document.querySelector('#type-age').textContent = 'typeof возраста: ' + typeof age;
document.querySelector('#type-student').textContent = 'typeof статуса: ' + typeof isStudent;

const projectsCount = 5;
const experience = 4;

let developerLevel;
if (projectsCount < 0) {
  developerLevel = 'Ошибка: количество проектов не может быть отрицательным';
} else if (projectsCount === 0) {
  developerLevel = 'Нет проектов';
} else if (projectsCount <= 2) {
  developerLevel = 'Новичок';
} else if (projectsCount <= 5) {
  developerLevel = 'Начинающий разработчик';
} else if (projectsCount <= 10) {
  developerLevel = 'Продвинутый разработчик';
} else {
  developerLevel = 'Опытный разработчик';
}

let ageStatus;
if (age < 0) {
  ageStatus = 'Ошибка: некорректный возраст';
} else if (age >= 18) {
  ageStatus = 'Совершеннолетний';
} else {
  ageStatus = 'Несовершеннолетний';
}

const canBeJunior = age >= 18 && experience >= 6 && projectsCount >= 3;
let juniorStatus;
if (projectsCount < 0 || age < 0 || experience < 0) {
  juniorStatus = 'Невозможно определить: ошибочные данные';
} else if (canBeJunior) {
  juniorStatus = 'Может претендовать на Junior';
} else {
  juniorStatus = 'Пока не может претендовать на Junior';
}

document.querySelector('#level-result').textContent = developerLevel;
document.querySelector('#age-result').textContent = ageStatus;
document.querySelector('#junior-result').textContent = juniorStatus;

const userRole = 'student';
const isRegistered = true;
const basePrice = 10000;

const isAdult = age >= 18;
const hasAllowedRole = userRole === 'student' || userRole === 'teacher';
const accessGranted = isRegistered && isAdult && hasAllowedRole;

let accessStatus;
if (!isRegistered) {
  accessStatus = 'Доступ запрещён: пользователь не зарегистрирован';
} else if (!isAdult) {
  accessStatus = 'Доступ запрещён: пользователь несовершеннолетний';
} else if (!hasAllowedRole) {
  accessStatus = 'Доступ запрещён: нужен статус student или teacher';
} else {
  accessStatus = 'Доступ разрешён';
}

let discountPercent;
if (userRole === 'student') {
  discountPercent = 30;
} else if (userRole === 'teacher') {
  discountPercent = 20;
} else {
  discountPercent = 0;
}

let priceText;
let percentText;
let discountText;
let finalText;
if (basePrice < 0) {
  priceText = 'Ошибка: цена не может быть отрицательной';
  percentText = '—';
  discountText = '—';
  finalText = '—';
} else {
  const discountAmount = basePrice * discountPercent / 100;
  const finalPrice = basePrice - discountAmount;
  priceText = basePrice + ' сом';
  percentText = discountPercent + '%';
  discountText = discountAmount + ' сом';
  finalText = finalPrice + ' сом';
}

document.querySelector('#access-result').textContent = accessStatus;
document.querySelector('#price-base').textContent = priceText;
document.querySelector('#price-percent').textContent = percentText;
document.querySelector('#price-discount').textContent = discountText;
document.querySelector('#price-final').textContent = finalText;

const selectedType = document.querySelector('#projectType').value;

let categoryName;
let categoryDescription;
let categoryExample;
switch (selectedType) {
  case 'web':
    categoryName = 'Веб-сайт';
    categoryDescription = 'Сайты и веб-приложения, работающие в браузере';
    categoryExample = 'Интернет-магазин';
    break;
  case 'mobile':
    categoryName = 'Мобильное приложение';
    categoryDescription = 'Программы для смартфонов и планшетов';
    categoryExample = 'Приложение доставки';
    break;
  case 'game':
    categoryName = 'Игра';
    categoryDescription = 'Интерактивные развлекательные проекты';
    categoryExample = '2D-платформер';
    break;
  case 'design':
    categoryName = 'UX/UI дизайн';
    categoryDescription = 'Проектирование интерфейсов и макетов';
    categoryExample = 'Макет в Figma';
    break;
  case 'other':
    categoryName = 'Другое';
    categoryDescription = 'Проекты вне основных категорий';
    categoryExample = 'Собственный проект';
    break;
  default:
    categoryName = 'Категория не найдена';
    categoryDescription = '—';
    categoryExample = '—';
}

document.querySelector('#category-name').textContent = categoryName;
document.querySelector('#category-description').textContent = categoryDescription;
document.querySelector('#category-example').textContent = categoryExample;

const projectStatus = projectsCount >= 5 ? 'Завершён' : 'В разработке';

document.querySelector('#card-name').textContent = fullName;
document.querySelector('#card-age').textContent = age;
document.querySelector('#card-age-status').textContent = ageStatus;
document.querySelector('#card-projects').textContent = projectsCount;
document.querySelector('#card-level').textContent = developerLevel;
document.querySelector('#card-experience').textContent = experience + ' мес.';
document.querySelector('#card-junior').textContent = juniorStatus;
document.querySelector('#card-category').textContent = categoryName;
document.querySelector('#card-category-description').textContent = categoryDescription;
document.querySelector('#card-category-example').textContent = categoryExample;
document.querySelector('#card-access').textContent = accessStatus;
document.querySelector('#card-price').textContent = priceText;
document.querySelector('#card-discount').textContent = percentText + ' (' + discountText + ')';
document.querySelector('#card-final').textContent = finalText;
document.querySelector('#card-project-status').textContent = projectStatus;
