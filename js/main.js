document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector(".burger");
  const modal = document.querySelector(".menu-modal");
  const modalInner = document.querySelector(".menu-modal__inner");
  const closeBtn = document.querySelector(".menu-modal__close");
  const headerMenu = document.querySelector(".header__menu");
  const headerNav = document.querySelector(".header__nav");

  if (burger && modal && closeBtn && headerMenu && modalInner && headerNav) {
    burger.addEventListener("click", () => {
      modal.classList.add("menu-modal--active");
      modalInner.appendChild(headerMenu);
    });

    closeBtn.addEventListener("click", () => {
      modal.classList.remove("menu-modal--active");
      headerNav.appendChild(headerMenu);
    });
  }
  modal.addEventListener("click", (e) => {
    // Если клик был ВНЕ внутреннего блока меню
    if (!modalInner.contains(e.target)) {
      modal.classList.remove("menu-modal--active");
      headerNav.appendChild(headerMenu);
    }
  });
  // Закрытие при клике на любой пункт меню
  headerMenu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      modal.classList.remove("menu-modal--active");
      headerNav.appendChild(headerMenu);
    }
  });
});
