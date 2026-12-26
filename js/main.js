import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { initProfile } from "./profile.js";
import { initReviews } from "./reviews.js";
import { initContent, reload } from "./content.js";
import { initBlog, loadBlog } from "./blog.js";
import { store } from "./storage.js";

function initVisits() {
    const visits = (Number(store.get("visits", sessionStorage)) || 0) + 1;
    store.set("visits", String(visits), sessionStorage);
    document.getElementById("visit-counter").textContent = visits;
}

async function init() {
    initTheme();
    initFAQ();
    initForm();
    initProfile();
    initReviews();
    initContent();
    initBlog();
    initVisits();
    await Promise.allSettled([reload(), loadBlog()]);   // разделы независимы
}
init().catch(console.error);
