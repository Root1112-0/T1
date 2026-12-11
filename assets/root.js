
(() => {
  const html = document.documentElement;
  const englishButton = document.getElementById("langEN");
  const persianButton = document.getElementById("langFA");

  function setLanguage(language) {
    const isPersian = language === "fa";

    html.lang = isPersian ? "fa" : "en";
    html.dir = isPersian ? "rtl" : "ltr";

    document.querySelectorAll("[data-en][data-fa]").forEach((element) => {
      element.textContent = isPersian
        ? element.getAttribute("data-fa")
        : element.getAttribute("data-en");
    });

    if (englishButton) {
      englishButton.classList.toggle("active", !isPersian);
      englishButton.setAttribute("aria-pressed", String(!isPersian));
    }

    if (persianButton) {
      persianButton.classList.toggle("active", isPersian);
      persianButton.setAttribute("aria-pressed", String(isPersian));
    }

    try {
      localStorage.setItem("root-language", language);
    } catch (error) {
      // Language switching still works if storage is unavailable.
    }
  }

  let savedLanguage = "en";

  try {
    savedLanguage = localStorage.getItem("root-language") || "en";
  } catch (error) {
    savedLanguage = "en";
  }

  setLanguage(savedLanguage);

  if (englishButton) {
    englishButton.addEventListener("click", () => setLanguage("en"));
  }

  if (persianButton) {
    persianButton.addEventListener("click", () => setLanguage("fa"));
  }
})();
