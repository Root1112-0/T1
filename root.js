(() => {
  let language = localStorage.getItem("root_lang") || "fa";

  function applyLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";

    document.querySelectorAll("[data-fa][data-en]").forEach((element) => {
      element.textContent = element.dataset[language];
    });

    const toggle = document.getElementById("langToggle");
    if (toggle) toggle.textContent = language === "fa" ? "EN" : "فا";
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage();

    const toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        language = language === "fa" ? "en" : "fa";
        localStorage.setItem("root_lang", language);
        applyLanguage();
      });
    }
  });
})();
