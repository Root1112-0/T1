
(() => {
  "use strict";

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];

  const html = document.documentElement;

  // Language
  function setLanguage(lang) {
    const language = lang === "fa" ? "fa" : "en";

    html.lang = language;
    html.dir = language === "fa" ? "rtl" : "ltr";

    $$("[data-en][data-fa]").forEach((element) => {
      element.textContent =
        element.dataset[language === "fa" ? "fa" : "en"];
    });

    $$("[data-lang-placeholder-en][data-lang-placeholder-fa]")
      .forEach((element) => {
        element.placeholder =
          element.dataset[
            language === "fa"
              ? "langPlaceholderFa"
              : "langPlaceholderEn"
          ];
      });

    $("#langEN")?.classList.toggle("active", language === "en");
    $("#langFA")?.classList.toggle("active", language === "fa");

    $("#langEN")?.setAttribute(
      "aria-pressed",
      String(language === "en")
    );
    $("#langFA")?.setAttribute(
      "aria-pressed",
      String(language === "fa")
    );

    try {
      localStorage.setItem("root-language", language);
    } catch (_) {}
  }

  $("#langEN")?.addEventListener("click", () => setLanguage("en"));
  $("#langFA")?.addEventListener("click", () => setLanguage("fa"));

  // Evidence viewer
  const modal = $("#evidenceModal");
  const modalImage = $("#evidenceModalImage");
  const modalTitle = $("#evidenceModalTitle");
  const modalDescription = $("#evidenceModalDescription");

  function closeEvidence() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function openEvidence(card) {
    if (!modal || !modalImage) return;

    const image = card.dataset.image;
    if (!image) return;

    modalImage.src = image;
    modalImage.alt = card.dataset.title || "Evidence";

    if (modalTitle) {
      modalTitle.textContent =
        card.dataset.title || "Evidence";
    }

    if (modalDescription) {
      modalDescription.textContent =
        card.dataset.description || "";
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  $$("[data-evidence]").forEach((card) => {
    card.addEventListener("click", () => openEvidence(card));
  });

  $("#evidenceModalClose")?.addEventListener("click", closeEvidence);

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeEvidence();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeEvidence();
  });

  // Evidence selection
  const selectedEvidence = new Set();

  $$("[data-select-evidence]").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.selectEvidence;
      if (!id) return;

      if (selectedEvidence.has(id)) {
        selectedEvidence.delete(id);
        card.classList.remove("selected");
      } else {
        selectedEvidence.add(id);
        card.classList.add("selected");
      }

      document.dispatchEvent(
        new CustomEvent("root:evidence-change", {
          detail: { selected: [...selectedEvidence] }
        })
      );
    });
  });

  // Suspect selection
  $$("[data-suspect]").forEach((suspect) => {
    suspect.addEventListener("click", () => {
      $$("[data-suspect]").forEach((item) => {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
      });

      suspect.classList.add("selected");
      suspect.setAttribute("aria-pressed", "true");

      document.dispatchEvent(
        new CustomEvent("root:suspect-selected", {
          detail: { suspect: suspect.dataset.suspect }
        })
      );
    });
  });

  // Motive selection
  $$("[data-motive]").forEach((motive) => {
    motive.addEventListener("click", () => {
      $$("[data-motive]").forEach((item) => {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
      });

      motive.classList.add("selected");
      motive.setAttribute("aria-pressed", "true");

      document.dispatchEvent(
        new CustomEvent("root:motive-selected", {
          detail: { motive: motive.dataset.motive }
        })
      );
    });
  });

  // Investigation progress
  const progress = $("#caseProgress");
  const progressText = $("#caseProgressText");

  function updateProgress() {
    const total = $$("[data-investigation-step]").length;
    const completed = $$(
      "[data-investigation-step].completed"
    ).length;

    if (progress) {
      progress.style.width =
        `${total ? (completed / total) * 100 : 0}%`;
    }

    if (progressText) {
      progressText.textContent = `${completed} / ${total}`;
    }
  }

  $$("[data-investigation-step]").forEach((step) => {
    step.addEventListener("click", () => {
      step.classList.toggle("completed");
      updateProgress();
    });
  });

  updateProgress();

  // Initial language
  let savedLanguage = "en";

  try {
    savedLanguage =
      localStorage.getItem("root-language") || "en";
  } catch (_) {}

  setLanguage(savedLanguage);
})();
