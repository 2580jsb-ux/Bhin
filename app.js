document.addEventListener("DOMContentLoaded", () => {
  // 모바일 내비게이션 토글
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 주요 업무 탭 필터링
  const tabButtons = document.querySelectorAll(".tab-btn");
  const missionCards = document.querySelectorAll(".mission-card");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.tab;

      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      missionCards.forEach((card) => {
        const match = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // FAQ 아코디언
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const expanded = question.getAttribute("aria-expanded") === "true";
      const answer = question.nextElementSibling;
      const icon = question.querySelector(".faq-icon");

      question.setAttribute("aria-expanded", String(!expanded));
      if (answer) {
        answer.hidden = expanded;
      }
      if (icon) {
        icon.textContent = expanded ? "+" : "−";
      }
    });
  });
});
