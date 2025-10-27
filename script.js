const menuBtn = document.querySelector(".menu-btn");

const closeBtn = document.querySelector(".close-icon");

const hamBurgerItems = document.querySelector(".hamBurger-items");

const menu = document.querySelector(".menu");

menuBtn.addEventListener("click", () => {
  hamBurgerItems.classList.add("hamBurger-items-open");
  menu.classList.add("menu-removal");
});

closeBtn.addEventListener("click", () => {
  hamBurgerItems.classList.remove("hamBurger-items-open");
  menu.classList.remove("menu-removal");
});
