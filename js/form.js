import { store } from "./storage.js";

let order = () => {};
export const orderService = (button) => order(button);

export function initForm() {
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

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;


function showResult(input, errorEl, message) {
    errorEl.textContent = message;
    input.classList.toggle("is-invalid", message !== "");
    input.classList.toggle("is-valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}


function clearResult(input, errorEl) {
    errorEl.textContent = "";
    input.classList.remove("is-invalid", "is-valid");
    input.removeAttribute("aria-invalid");
}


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


function validatePhone() {
    
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    let message = "";

    if (phone === "") {
        message = "Введите номер телефона";
    } else if (!phoneRe.test(phone)) {
        message = "Введите номер в формате +996 и 9 цифр";
    }
    return showResult(phoneInput, phoneError, message);
}


function formatPhone(rawValue) {
    let digits = rawValue.replace(/\D/g, ""); 

    
    if (rawValue.trim().startsWith("+996") || (digits.startsWith("996") && digits.length > 9)) {
        digits = digits.slice(3);
    } else if (digits.length === 10 && digits.startsWith("0")) {
        digits = digits.slice(1); 
    }

    digits = digits.slice(0, 9); 

    
    let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}

phoneInput.addEventListener("input", () => {
    phoneInput.value = formatPhone(phoneInput.value);
});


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

function updateMessageLength() {
    messageLength.textContent = messageInput.value.length;
}

messageInput.addEventListener("input", updateMessageLength);


nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
phoneInput.addEventListener("blur", validatePhone);
messageInput.addEventListener("blur", validateMessage);
serviceSelect.addEventListener("change", validateService);
agreeInput.addEventListener("change", validateAgreement);


contactForm.addEventListener("input", () => {
    saveDraft();
    formFeedback.textContent = "";
    formFeedback.classList.remove("success", "error");
    if (!sending) hideStatus();
});
contactForm.addEventListener("change", saveDraft);

let lastAutoMessage = ""; 

// ===== Лаб. №14, задание 05: черновик всей формы =====
function saveDraft() {
    store.setJSON("draft", {
        name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        service: serviceSelect.value,
        message: messageInput.value,
        agree: agreeInput.checked
    });
}

const savedDraft = store.get("draft");
if (savedDraft !== null) {
    let draft;
    try {
        draft = JSON.parse(savedDraft);
    } catch {
        // Поддержка черновиков сообщения в прежнем текстовом формате.
        draft = { message: savedDraft };
    }

    if (typeof draft === "string") {
        messageInput.value = draft;
    } else if (draft && typeof draft === "object" && !Array.isArray(draft)) {
        if (typeof draft.name === "string") nameInput.value = draft.name;
        if (typeof draft.email === "string") emailInput.value = draft.email;
        if (typeof draft.phone === "string") phoneInput.value = draft.phone;
        if (typeof draft.service === "string") serviceSelect.value = draft.service;
        if (typeof draft.message === "string") messageInput.value = draft.message;
        agreeInput.checked = draft.agree === true;
    }
}
updateMessageLength();

// ===== Лаб. №14, задание 14: состояния интерфейса формы =====
const formStatus = document.getElementById("form-status");
const statusSpinner = formStatus.querySelector(".spinner");
const statusText = document.getElementById("status-text");
const sendBtn = document.getElementById("send-btn");

function setState(type, message = "") {
    formStatus.classList.remove("loading", "success", "error");
    formStatus.classList.add(type);
    formStatus.hidden = false;
    statusSpinner.hidden = type !== "loading";
    statusText.textContent = message;
    sendBtn.disabled = type === "loading";
}

function hideStatus() {
    formStatus.hidden = true;
    formStatus.classList.remove("loading", "success", "error");
    statusText.textContent = "";
}

// Блокировка полей на время «отправки» (FormData собирается ДО неё)
function setFormLocked(locked) {
    for (const element of contactForm.elements) {
        element.disabled = locked;
    }
}

function clearValidation() {
    clearResult(nameInput, nameError);
    clearResult(emailInput, emailError);
    clearResult(phoneInput, phoneError);
    clearResult(serviceSelect, serviceError);
    clearResult(messageInput, messageError);
    clearResult(agreeInput, agreeError);
}

// ===== Лаб. №14, задание 12: Promise =====
// Для проверки на защите: true — всегда успех, false — всегда ошибка,
// null — случайно (≈70% успеха).
const FORCE_RESULT = null;

function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) resolve("Заявка принята!");
            else reject(new Error("Ошибка отправки"));
        }, 2000);
    });
}

// Проверка обоих сценариев (результат — в консоли)
sendForm(true)
    .then(msg => console.log("sendForm(true):", msg))
    .catch(err => console.log("sendForm(true) ошибка:", err.message))
    .finally(() => console.log("sendForm(true): завершено"));
sendForm(false)
    .then(msg => console.log("sendForm(false):", msg))
    .catch(err => console.log("sendForm(false):", err.message))
    .finally(() => console.log("sendForm(false): завершено"));

// ===== Задание 13: асинхронная отправка =====
let sending = false;

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) return;                 // защита от повторного submit

    // Шесть проверок лабораторной №13 (без ранних выходов — подсветим все поля)
    const checks = [validateName(), validateEmail(), validatePhone(),
        validateService(), validateMessage(), validateAgreement()];

    if (!checks.every(Boolean)) {
        hideStatus();
        formFeedback.classList.remove("success");
        formFeedback.classList.add("error");
        formFeedback.textContent = "Исправьте ошибки в форме и попробуйте снова.";
        return;
    }

    // FormData — до блокировки полей (отключённые поля в неё не попадают)
    const data = Object.fromEntries(new FormData(contactForm));
    data.name = data.name.trim();
    data.email = data.email.trim();
    data.phone = data.phone.replace(/[\s()-]/g, ""); 
    data.message = data.message.trim();
    data.agree = agreeInput.checked;
    console.log("Данные формы (тестовые, без сервера):", data);

    sending = true;
    formFeedback.textContent = "";
    formFeedback.classList.remove("success", "error");
    setState("loading", "Отправляем...");
    setFormLocked(true);

    try {
        const result = await sendForm(FORCE_RESULT ?? Math.random() > 0.3);

        contactForm.reset();
        clearValidation();
        updateMessageLength();
        lastAutoMessage = "";
        store.remove("draft");           // черновик удаляем только при успехе
        setState("success", `Спасибо, ${data.name}! ${result}`);
    } catch (err) {
        // Данные и черновик сохраняются, повторная отправка возможна
        setState("error", err.message + ". Данные сохранены — попробуйте ещё раз.");
    } finally {
        sending = false;
        setFormLocked(false);
        sendBtn.disabled = false;
    }
});


order = function (button) {
    serviceSelect.value = button.dataset.service; 
    if (serviceSelect.classList.contains("is-invalid")) validateService();

    
    const optionText = serviceSelect.options[serviceSelect.selectedIndex].text;
    if (messageInput.value.trim() === "" || messageInput.value === lastAutoMessage) {
        lastAutoMessage = `Здравствуйте! Хочу заказать: ${optionText}.`;
        messageInput.value = lastAutoMessage;
        updateMessageLength();
        if (messageInput.classList.contains("is-invalid")) validateMessage();
    }
    saveDraft();

    contactForm.scrollIntoView({ behavior: "smooth" });
    nameInput.focus({ preventScroll: true });
}

}
