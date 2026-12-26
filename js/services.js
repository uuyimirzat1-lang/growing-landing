import { orderService } from "./form.js";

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
  arrow.textContent = "↗️";

  // Лаб. №13, задание 14: кнопка «Заказать» хранит услугу в data-service
  const orderBtn = document.createElement("button");
  orderBtn.type = "button";
  orderBtn.classList.add("order-btn");
  orderBtn.dataset.service = service.value;
  orderBtn.textContent = "Заказать";
  orderBtn.addEventListener("click", () => orderService(orderBtn));

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(orderBtn);
  card.appendChild(arrow);

  return card;
}

export function setServices(services) {
    const container = document.querySelector("#services-list");
    container.replaceChildren(...services.map(createServiceCard));
}
