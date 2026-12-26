import { loadJSON } from "./api.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";

const SECTIONS = ["services", "projects", "reviews"];
let loading = false;

function showState(name, type, message = "") {
    const section = document.getElementById(name);
    const status = section.querySelector(".content-status");
    const retry = section.querySelector(".content-retry");
    const texts = { loading: "Загрузка…", empty: "Пока здесь пусто.", error: "Не удалось загрузить: " + message };
    status.hidden = type === "success";
    status.textContent = texts[type] ?? "";
    retry.hidden = type !== "error";
    section.querySelector(".content-body").hidden = type !== "success";
}

function loadContent() {
    return Promise.all([loadJSON("projects.json"), loadJSON("services.json"), loadJSON("reviews.json")]);
}

export async function reload() {
    if (loading) return;
    loading = true;
    const buttons = document.querySelectorAll(".content-retry");
    buttons.forEach(b => b.disabled = true);
    SECTIONS.forEach(name => showState(name, "loading"));
    try {
        const [projects, services, reviews] = await loadContent();
        setProjects(projects);
        setServices(services);
        setReviews(reviews);
        const data = { projects, services, reviews };
        SECTIONS.forEach(name => showState(name, data[name].length ? "success" : "empty"));
    } catch (err) {
        setReviews([]);
        SECTIONS.forEach(name => showState(name, "error", err.message));
    } finally {
        loading = false;
        buttons.forEach(b => b.disabled = false);
    }
}

export function initContent() {
    document.querySelectorAll(".content-retry").forEach(b => b.addEventListener("click", reload));
}
