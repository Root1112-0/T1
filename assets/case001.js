
(() => {
  "use strict";

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];

  let selectedSuspect = null;
  let selectedMotive = null;

  const selectedEvidence = new Set();

  // Evidence cards: select and inspect
  const modal = $("#evidenceModal");
  const modalImage = $("#evidenceModalImage");
  const modalTitle = $("#evidenceModalTitle");
  const modalDescription = $("#evidenceModalDescription");

  function openEvidence(card) {
    if (!modal || !modalImage) return;

    modalImage.src = card.dataset.image || "";
    modalImage.alt = card.dataset.title || "Evidence";

    if (modalTitle) {
      modalTitle.textContent = card.dataset.title || "";
    }

    if (modalDescription) {
      modalDescription.textContent =
        card.dataset.description || "";
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeEvidence() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  $$("[data-evidence]").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.selectEvidence;

      if (id) {
        if (selectedEvidence.has(id)) {
          selectedEvidence.delete(id);
          card.classList.remove("selected");
        } else {
          selectedEvidence.add(id);
          card.classList.add("selected");
        }
      }

      openEvidence(card);
    });
  });

  $("#evidenceModalClose")?.addEventListener(
    "click",
    closeEvidence
  );

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeEvidence();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeEvidence();
  });

  // Suspect selection
  $$("[data-suspect]").forEach((card) => {
    card.addEventListener("click", () => {
      selectedSuspect = card.dataset.suspect;

      $$("[data-suspect]").forEach((item) => {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
      });

      card.classList.add("selected");
      card.setAttribute("aria-pressed", "true");
    });
  });

  // Motive selection
  $$("[data-motive]").forEach((card) => {
    card.addEventListener("click", () => {
      selectedMotive = card.dataset.motive;

      $$("[data-motive]").forEach((item) => {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
      });

      card.classList.add("selected");
      card.setAttribute("aria-pressed", "true");
    });
  });

  // Submit investigation theory
  const submitButton = $("#submitTheory");
  const result = $("#theoryResult");

  submitButton?.addEventListener("click", () => {
    const language = document.documentElement.lang === "fa"
      ? "fa"
      : "en";

    if (!selectedSuspect || !selectedMotive) {
      if (result) {
        result.hidden = false;
        result.textContent = language === "fa"
          ? "ابتدا یک مظنون و یک انگیزه انتخاب کن."
          : "Please select a suspect and a motive first.";
      }
      return;
    }

    const suspectNames = {
      alex: {
        en: "Alex Morgan",
        fa: "الکس مورگان"
      },
      clara: {
        en: "Clara Hayes",
        fa: "کلارا هیز"
      },
      henry: {
        en: "Henry Cole",
        fa: "هنری کول"
      }
    };

    const motiveNames = {
      money: {
        en: "Money and inheritance",
        fa: "پول و ارث"
      },
      revenge: {
        en: "Revenge",
        fa: "انتقام"
      },
      jealousy: {
        en: "Jealousy",
        fa: "حسادت"
      },
      secret: {
        en: "A hidden secret",
        fa: "یک راز پنهان"
      }
    };

    const suspect = suspectNames[selectedSuspect][language];
    const motive = motiveNames[selectedMotive][language];

    if (result) {
      result.hidden = false;
      result.textContent = language === "fa"
        ? `نظریه تو ثبت شد: مظنون انتخابی: ${suspect}؛ انگیزه: ${motive}؛ تعداد مدارک انتخاب‌شده: ${selectedEvidence.size}. این یک پرونده آزمایشی است و هنوز پاسخ نهایی بازی تعریف نشده است.`
        : `Your theory has been recorded: Suspect: ${suspect}; Motive: ${motive}; Evidence selected: ${selectedEvidence.size}. This is a test case and the final game solution has not been configured yet.`;
    }

    result?.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  });
})();
