const langButton = document.getElementById("languageSwitch");
let currentLanguage = "fr";
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-fr][data-en]").forEach((element) => {
    const value = element.dataset[language];
    if (value !== undefined) element.textContent = value;
  });
  langButton.textContent = language === "fr" ? "EN" : "FR";
  langButton.setAttribute("aria-label", language === "fr" ? "Switch to English" : "Passer en français");
}
langButton.addEventListener("click", () => setLanguage(currentLanguage === "fr" ? "en" : "fr"));
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "✕" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();
