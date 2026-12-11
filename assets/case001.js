(() => {
  const timer = document.getElementById("timer");
  if (!timer) return;

  const timerKey = "root_case001_started";
  let startedAt = Number(localStorage.getItem(timerKey)) || Date.now();
  localStorage.setItem(timerKey, String(startedAt));

  let expired = false;

  function updateTimer() {
    const remaining = Math.max(0, 12 * 60 * 1000 - (Date.now() - startedAt));
    const totalSeconds = Math.ceil(remaining / 1000);
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");

    timer.textContent = `${minutes}:${seconds}`;

    if (remaining === 0 && !expired) {
      expired = true;
      document.getElementById("result").textContent =
        document.documentElement.lang === "fa"
          ? "مظنون فرار کرد!"
          : "THE SUSPECT ESCAPED!";
    }
  }

  updateTimer();
  window.setInterval(updateTimer, 250);

  document.getElementById("restart")?.addEventListener("click", () => {
    startedAt = Date.now();
    localStorage.setItem(timerKey, String(startedAt));
    expired = false;
    document.getElementById("result").textContent = "";
    updateTimer();
  });

  document.querySelectorAll(".evidence img").forEach((image) => {
    image.addEventListener("click", () => {
      const zoom = document.getElementById("zoom");
      const zoomImage = document.getElementById("zoomImg");
      if (!zoom || !zoomImage) return;

      zoomImage.src = image.src;
      zoom.classList.add("show");
    });
  });

  document.getElementById("closeZoom")?.addEventListener("click", () => {
    document.getElementById("zoom")?.classList.remove("show");
  });

  document.getElementById("zoom")?.addEventListener("click", (event) => {
    if (event.target.id === "zoom") {
      event.currentTarget.classList.remove("show");
    }
  });

  document.getElementById("submitReport")?.addEventListener("click", () => {
    const report = {
      suspect: document.getElementById("suspect")?.value || "",
      motive: document.getElementById("motive")?.value || "",
      method: document.getElementById("method")?.value || "",
      reasoning: document.getElementById("reasoning")?.value || ""
    };

    localStorage.setItem("root_case001_report", JSON.stringify(report));

    document.getElementById("result").textContent =
      document.documentElement.lang === "fa"
        ? "گزارش روی همین مرورگر ذخیره شد."
        : "Report saved in this browser.";
  });
})();
