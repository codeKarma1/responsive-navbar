const hamburger = document.querySelector(".hamburger");
const navItems = document.querySelector(".nav-items");
let menuOpen = false;
hamburger.addEventListener("click", () => {
  if (menuOpen == false) {
    navItems.style.display = "block";
    menuOpen = true;
  } else if (menuOpen == true) {
    navItems.style.display = "none";
    menuOpen = false;
  }
});
