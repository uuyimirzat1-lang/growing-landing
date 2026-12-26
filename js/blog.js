import { requestJSON } from "./api.js";

const BASE = "https://jsonplaceholder.typicode.com";
const STEP = 6;
let posts = [], users = [], limit = STEP, loading = false;
const cards = new Map();   // карточка создаётся один раз: комментарии не теряются
const $ = (id) => document.getElementById(id);

function element(tag, text, className = "") {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = className;
    return node;
}

function createBlogCard(post) {
    const author = users.find(user => user.id === post.userId);
    const card = element("article", "", "blog-card");
    const button = element("button", "Читать подробнее", "order-btn");
    button.type = "button";
    const box = element("div", "", "blog-comments");
    box.hidden = true;
    let busy = false, loaded = false;

    async function loadComments() {
        if (busy) return;                      // без параллельных запросов
        busy = true;
        box.replaceChildren(element("p", "Загрузка комментариев…"));
        try {
            const comments = await requestJSON(`${BASE}/posts/${post.id}/comments`);
            box.replaceChildren(...comments.map(c => {
                const item = element("div", "", "blog-comment");
                item.append(element("strong", c.name), element("p", c.body));
                return item;
            }));
            if (!comments.length) box.replaceChildren(element("p", "Комментариев пока нет."));
            loaded = true;
        } catch (err) {
            const retry = element("button", "Повторить", "order-btn");
            retry.type = "button";
            retry.addEventListener("click", loadComments);
            box.replaceChildren(element("p", "Ошибка: " + err.message), retry);
        } finally {
            busy = false;
        }
    }

    button.addEventListener("click", () => {
        box.hidden = false;
        if (!loaded) loadComments();
    });
    card.append(element("h3", post.title), element("p", post.body),
        element("p", author?.name ?? "Неизвестный автор", "blog-author-name"), button, box);
    return card;
}

function filterPosts(list, query, authorId) {
    return list.filter(post =>
        post.title.toLowerCase().includes(query.trim().toLowerCase()) &&
        (authorId === "all" || post.userId === Number(authorId)));
}

function render() {
    const filtered = filterPosts(posts, $("blog-search").value, $("blog-author").value);
    $("blog-list").replaceChildren(...filtered.slice(0, limit).map(post => {
        if (!cards.has(post.id)) cards.set(post.id, createBlogCard(post));
        return cards.get(post.id);
    }));
    $("blog-more").hidden = limit >= filtered.length;
    $("blog-status").hidden = filtered.length > 0;
    $("blog-status").textContent = filtered.length ? "" : "Публикации не найдены.";
}

export async function loadBlog() {
    if (loading) return;
    loading = true;
    $("blog-retry").hidden = true;
    $("blog-more").hidden = true;
    $("blog-list").replaceChildren();
    $("blog-status").hidden = false;
    $("blog-status").textContent = "Загрузка…";
    try {
        [posts, users] = await Promise.all([requestJSON(BASE + "/posts"), requestJSON(BASE + "/users")]);
        cards.clear();
        const all = new Option("Все авторы", "all");
        $("blog-author").replaceChildren(all, ...users.map(u => new Option(u.name, u.id)));
        render();
    } catch (err) {
        $("blog-status").textContent = "Не удалось загрузить Blog: " + err.message;
        $("blog-retry").hidden = false;
    } finally {
        loading = false;
    }
}

export function initBlog() {
    const reset = () => { limit = STEP; render(); };
    $("blog-search").addEventListener("input", reset);
    $("blog-author").addEventListener("change", reset);
    $("blog-more").addEventListener("click", () => { limit += STEP; render(); });
    $("blog-retry").addEventListener("click", loadBlog);
}
