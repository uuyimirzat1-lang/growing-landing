let themeBtn;

function readTheme() {
  try {
    return localStorage.getItem("theme");
  } catch (error) {
    console.warn("Не удалось прочитать тему:", error.message);
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch (error) {
    console.warn("Не удалось сохранить тему:", error.message);
  }
}

function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.textContent = dark ? "☀" : "☾";
  themeBtn.setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить темную тему");
  themeBtn.setAttribute("aria-pressed", String(dark));
}

export function initTheme() {
  themeBtn = document.querySelector(".theme-toggle");
  applyTheme(readTheme() === "dark");
  
  themeBtn.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    applyTheme(dark);
    saveTheme(dark ? "dark" : "light");
  });
}
