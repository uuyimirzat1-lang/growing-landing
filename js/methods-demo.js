// Учебный модуль (задание 08). Сайт его не импортирует. Запуск из Console:
// await import("./js/methods-demo.js")
import { requestJSON } from "./api.js";

const base = "https://jsonplaceholder.typicode.com/posts";
const headers = { "Content-Type": "application/json; charset=UTF-8" };
const post = { title: "Demo", body: "Text", userId: 1 };

async function demo() {
    console.log("GET", await requestJSON(base + "/1"));
    for (const method of ["POST", "PUT", "PATCH"]) {
        const url = method === "POST" ? base : base + "/1";
        const body = method === "PATCH" ? { title: "New" } : post;
        console.log(method, await requestJSON(url, { method, headers, body: JSON.stringify(body) }));
    }
    console.log("DELETE", await requestJSON(base + "/1", { method: "DELETE" }));
}
demo().catch(console.error);
