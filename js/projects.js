import { store } from "./storage.js";

let projects = [];

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");
    card.dataset.id = project.id;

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

    // Лаб. №14, задание 07: кнопка «Избранное»
    const isFavorite = favorites.includes(project.id);
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-btn");
    heart.textContent = isFavorite ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFavorite));
    heart.setAttribute("aria-label", "Избранное: " + project.title);
    heart.addEventListener("click", () => toggleFavorite(project.id));
    imageWrapper.appendChild(heart);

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
        case "name-asc": 
            result.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case "name-desc":
            result.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case "rating-desc": 
            result.sort((a, b) => b.rating - a.rating);
            break;
        case "year-desc": 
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

// Лаб. №14: избранное хранит только ID проектов
let favorites = store.getJSON("favorites", []);
if (!Array.isArray(favorites)) favorites = [];
let onlyFavorites = false;

function saveFavorites() {
    store.setJSON("favorites", favorites);
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }
    saveFavorites();
    updateProjects();

    // Карточки перерисованы: возвращаем фокус на то же сердечко (для клавиатуры)
    const heart = document.querySelector(`.project-card[data-id="${id}"] .favorite-btn`);
    if (heart) heart.focus();
}

function filterFavorites(items) {
    return onlyFavorites
        ? items.filter(p => favorites.includes(p.id))
        : items;
}

// Лаб. №14, задание 04: фильтры сохраняются одним объектом
function saveFilters() {
    store.setJSON("filters", { category, technology, sortBy });
}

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
    emptyState.querySelector("p").textContent =
        onlyFavorites && favorites.length === 0
            ? "В избранном пока пусто: нажмите ♡ на карточке проекта."
            : "Проекты не найдены.";

    showMoreBtn.classList.toggle("hidden", limit >= filteredProjects.length);
}

function showMore() {
    limit += 4;
    updateProjects();
}


// 13
function searchProjects(projectsArray, query = "") {
    query = query.trim().toLowerCase();
    if (query === "") {
        return projectsArray; 
    }
    return projectsArray.filter(
        (project) =>
            project.title.toLowerCase().includes(query) ||
            project.description.toLowerCase().includes(query) ||
            project.technologies.some((tech) => tech.toLowerCase().includes(query))
    );
}



function updateProjects() {
    let result = searchProjects(projects, query);    
    result = filterProjects(result, category);        
    result = filterByTechnology(result, technology);  
    result = filterFavorites(result);                 // Лаб. №14, задание 08
    result = sortProjects(result, sortBy);            
    renderProjects(result, limit);                    
    updateCounter(result.length);                     
    updateEmptyState(result);                          
    updateFavoritesUI();
}

// Счётчик всех избранных ID и состояние кнопки-фильтра
function updateFavoritesUI() {
    favoritesCount.textContent = favorites.length;
    favoritesBtn.classList.toggle("is-selected", onlyFavorites);
    favoritesBtn.setAttribute("aria-pressed", String(onlyFavorites));
}


const categoryBtns = document.querySelectorAll(".category");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const showMoreBtn = document.getElementById("show-more");
const searchInput = document.getElementById("project-search1");
const clearSearchBtn = document.getElementById("clear-search1");
const favoritesBtn = document.getElementById("favorites-filter");
const favoritesCount = document.getElementById("favorites-count");

// Лаб. №14, задание 11: универсальный debounce (Rest + Spread)
function debounce(fn, delay = 300) {
    let timerId;
    const debounced = (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
    debounced.cancel = () => clearTimeout(timerId);
    return debounced;
}
// Создаём один раз, а не при каждом input
const delayedUpdate = debounce(updateProjects, 300);


categoryBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        categoryBtns.forEach(b => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        category = btn.dataset.category;
        limit = 4;
        saveFilters();
        updateProjects();
    });
});

techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    saveFilters();
    updateProjects();
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    saveFilters();
    updateProjects();
});

// Задание 11: query обновляем сразу, откладываем только рендер
searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    if (query.trim() === "") {
        delayedUpdate.cancel();
        updateProjects();          // очистка поля — результаты сразу
    } else {
        delayedUpdate();
    }
});

clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    delayedUpdate.cancel();
    updateProjects(); 
    searchInput.focus();
});

// Задание 08: режим «только избранное»
favoritesBtn.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    limit = 4;
    updateProjects();
});

showMoreBtn.addEventListener("click", showMore);

// Задание 04: восстановление фильтров (только допустимые значения)
function restoreFilters() {
    const stored = store.getJSON("filters", {});
    const saved = stored && typeof stored === "object" ? stored : {};

    const categories = [...categoryBtns].map(btn => btn.dataset.category);
    const technologies = [...techSelect.options].map(opt => opt.value);
    const sorts = [...sortSelect.options].map(opt => opt.value);

    category = categories.includes(saved.category) ? saved.category : category;
    technology = technologies.includes(saved.technology) ? saved.technology : technology;
    sortBy = sorts.includes(saved.sortBy) ? saved.sortBy : sortBy;

    // Интерфейс должен совпадать с State
    categoryBtns.forEach(btn =>
        btn.classList.toggle("is-selected", btn.dataset.category === category));
    techSelect.value = technology;
    sortSelect.value = sortBy;
}

restoreFilters();   // фильтры восстанавливаются до первого рендера

export function setProjects(list) {
    projects = list;
    if (list.length) favorites = favorites.filter(id => list.some(p => p.id === id));
    updateProjects();
}
