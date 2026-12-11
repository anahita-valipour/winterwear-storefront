// JavaScript اصلاح‌شده

  const header = document.querySelector("header");
  window.addEventListener("scroll", function () {
    header.classList.toggle("sticky", window.scrollY > 0);
  });

  const menu = document.querySelector("#menu-icon");
  const navmenu = document.querySelector(".navmenu");

  menu.addEventListener("click", () => {
    menu.classList.toggle("fa-bars");   // آیکون منو
    menu.classList.toggle("fa-times");  // آیکون ضربدر
    navmenu.classList.toggle("open");   // نمایش منو
  });
