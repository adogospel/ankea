const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});


/* =====================
   NAVBAR STICKY SCROLL
===================== */
const navWrapper = document.getElementById("navWrapper");
const navbar = document.getElementById("navbar");
const topBar = document.getElementById("topBar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 80) {

    // cacher texte haut
    topBar.classList.add("hidden");

    // navbar fixe pleine largeur
    navWrapper.classList.add(
      "fixed",
      "top-0",
      "left-0",
      "w-full",
      "px-0"
    );

    navbar.classList.remove("rounded-xl");
    navbar.classList.add("rounded-none", "shadow-md");

  } else {

    // retour normal
    topBar.classList.remove("hidden");

    navWrapper.classList.remove(
      "fixed",
      "top-0",
      "left-0",
      "w-full",
      "px-0"
    );

    navbar.classList.add("rounded-xl");
    navbar.classList.remove("rounded-none", "shadow-md");
  }
});