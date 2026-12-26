export function initFAQ() {
const faqQuestions = document.querySelectorAll(".faq-question");

function setFaqState(item, isOpen) {
  const button = item.querySelector(".faq-question");
  item.classList.toggle("active", isOpen);
  button.setAttribute("aria-expanded", String(isOpen));
  button.querySelector("span").textContent = isOpen? "-" : "+";
}

for(const button of faqQuestions) {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const wasOpen = item.classList.contains("active");

    for (const other of document.querySelectorAll(".faq-item")) {
      setFaqState(other, false);
    }
    if(!wasOpen) {
      setFaqState(item, true);
    }
  });
}



}
