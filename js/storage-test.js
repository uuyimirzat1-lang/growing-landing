// Лаб. №14, задание 02: тестовая страница для localStorage (отдельный origin!)
const logEl = document.getElementById("log");

function log(text) {
  logEl.textContent += text + "\n";
  logEl.scrollTop = logEl.scrollHeight;
  console.log(text);
}

document.getElementById("origin").textContent = location.origin;

function dump() {
  log(`Ключей: ${localStorage.length}`);
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    log(`  [${i}] ${key} = ${localStorage.getItem(key)}`);
  }
}

document.getElementById("btn-set").addEventListener("click", () => {
  localStorage.setItem("demo", "42");
  log('setItem("demo", "42") → сохранено');
});

document.getElementById("btn-get").addEventListener("click", () => {
  log(`getItem("demo") → ${JSON.stringify(localStorage.getItem("demo"))}`);
});

document.getElementById("btn-missing").addEventListener("click", () => {
  log(`getItem("нет-такого") → ${localStorage.getItem("нет-такого")}`); // null
});

document.getElementById("btn-key").addEventListener("click", () => {
  log(`key(0) → ${JSON.stringify(localStorage.key(0))}`);
});

document.getElementById("btn-length").addEventListener("click", () => {
  log(`length → ${localStorage.length}`);
});

document.getElementById("btn-remove").addEventListener("click", () => {
  localStorage.removeItem("demo");
  log(`removeItem("demo") → теперь getItem = ${localStorage.getItem("demo")}`);
});

document.getElementById("btn-dump").addEventListener("click", dump);

document.getElementById("btn-clear").addEventListener("click", () => {
  const ok = confirm(
    "clear() удалит ВСЕ ключи origin " + location.origin +
    ".\nЭто тестовый origin, отдельный от основного сайта?"
  );
  if (!ok) {
    log("clear() отменён");
    return;
  }
  log(`До clear(): ключей ${localStorage.length}`);
  localStorage.clear();
  log(`После clear(): ключей ${localStorage.length}`);
});

log("Готово. Нажимайте кнопки и сравнивайте с DevTools → Application → Local Storage.");
