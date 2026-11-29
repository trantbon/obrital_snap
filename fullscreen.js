(function () {
  if (document.getElementById("fullscreen-btn") || document.getElementById("global-fs-btn")) {
    return;
  }

  const style = document.createElement("style");
  style.textContent = `
    #global-fs-btn {
      position: fixed;
      bottom: 16px;
      right: 16px;
      z-index: 99999;
      background: rgba(15, 23, 42, 0.9);
      color: #f8fafc;
      border: 1px solid rgba(56, 189, 248, 0.5);
      padding: 0.5rem 0.9rem;
      border-radius: 12px;
      font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 0.78rem;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55);
      backdrop-filter: blur(6px);
      transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
    }
    #global-fs-btn:hover {
      border-color: #4ade80;
      background: rgba(30, 41, 59, 0.98);
      transform: translateY(-2px);
    }
    body.global-fs-active {
      margin: 0 !important;
      padding: 0 !important;
      width: 100vw !important;
      height: 100vh !important;
      overflow: hidden !important;
    }
    body.global-fs-active > div,
    body.global-fs-active > main,
    body.global-fs-active .game-shell,
    body.global-fs-active .game-container {
      width: 100vw !important;
      height: 100vh !important;
      max-width: 100vw !important;
      max-height: 100vh !important;
      border-radius: 0 !important;
      border: none !important;
    }
  `;
  document.head.appendChild(style);

  const btn = document.createElement("button");
  btn.id = "global-fs-btn";
  btn.textContent = "⛶ Fullscreen (F)";
  document.body.appendChild(btn);

  function syncFullscreenState() {
    const active = !!document.fullscreenElement || document.body.classList.contains("global-fs-active");
    btn.textContent = active ? "🗗 Exit Fullscreen" : "⛶ Fullscreen (F)";
    window.dispatchEvent(new Event("resize"));
  }

  function toggleGlobalFullscreen() {
    const isFs = !!document.fullscreenElement || document.body.classList.contains("global-fs-active");
    if (!isFs) {
      const target = document.documentElement;
      if (target.requestFullscreen) {
        target.requestFullscreen()
          .then(() => document.body.classList.add("global-fs-active"))
          .catch(() => {
            document.body.classList.add("global-fs-active");
            syncFullscreenState();
          });
      } else {
        document.body.classList.add("global-fs-active");
        syncFullscreenState();
      }
    } else {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      document.body.classList.remove("global-fs-active");
      syncFullscreenState();
    }
  }

  btn.addEventListener("click", toggleGlobalFullscreen);

  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) {
      document.body.classList.remove("global-fs-active");
    }
    syncFullscreenState();
  });

  window.addEventListener("keydown", (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.code === "KeyF") {
      toggleGlobalFullscreen();
    }
  });
})();