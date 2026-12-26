let reviews = [];
let currentIndex = 0;

const reviewTextEl = document.querySelector("#review-text");
const reviewAuthorEl = document.querySelector("#review-author");
const reviewAvatarEl = document.querySelector(".review-avatar");
const reviewStarsEl = document.querySelector(".review-stars");
const reviewCounterEl = document.querySelector("#review-counter");

function renderSlide() {
  const review = reviews[currentIndex];

  reviewTextEl.textContent = "«" + review.text + "»";
  reviewAuthorEl.textContent = review.author;
  reviewAvatarEl.textContent = review.author.split(" ").map(word => word[0]).join("");
  reviewStarsEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  reviewCounterEl.textContent =
    String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

export function initReviews() {
document.querySelector("#prev-review").addEventListener("click", prevSlide);
document.querySelector("#next-review").addEventListener("click", nextSlide);
bindSlider();

}

// Лаб. №14, задания 09–10: автоматическая смена отзывов каждые 5 секунд
const slider = document.querySelector(".reviews-slider");
const SLIDER_DELAY = 5000;
let intervalId = null;

function startSlider() {
  if (intervalId !== null || reviews.length === 0) return;      // второй интервал не создаём
  intervalId = setInterval(nextSlide, SLIDER_DELAY);
}

function stopSlider() {
  clearInterval(intervalId);
  intervalId = null;                     // clearInterval сам ID не сбрасывает
}

function bindSlider() {
slider.addEventListener("mouseenter", stopSlider);
slider.addEventListener("mouseleave", startSlider);
// То же для клавиатуры: пока фокус на кнопках отзывов, слайды не переключаются
slider.addEventListener("focusin", stopSlider);
slider.addEventListener("focusout", (event) => {
  if (!slider.contains(event.relatedTarget)) startSlider();
});
}


export function setReviews(list) {
    stopSlider();
    reviews = list;
    currentIndex = 0;
    if (reviews.length === 0) return;   // пустой массив: интервал не запускаем
    renderSlide();
    startSlider();
}
