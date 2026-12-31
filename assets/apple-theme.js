/* Syncs Apple Light/Dark theme across all engsoft7.com.br subpages */
(() => {
  const root = document.body;
  const saved = (() => { try { return localStorage.getItem("engsoft7-theme"); } catch { return null; } })();
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;

  const apply = (theme, btn) => {
    const light = theme === "light";
    root.dataset.theme = light ? "light" : "dark";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", light ? "#ffffff" : "#000000");
    if (btn) {
      btn.textContent = light ? "Escuro" : "Claro";
      btn.setAttribute("aria-pressed", String(light));
    }
  };

  let btn = null;
  const topbar = document.querySelector(".topbar") || document.querySelector("header nav");
  if (topbar && !document.querySelector(".apple-theme-btn")) {
    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "apple-theme-btn";
    btn.setAttribute("aria-label", "Alternar tema");
    topbar.appendChild(btn);
    btn.addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      apply(next, btn);
      try { localStorage.setItem("engsoft7-theme", next); } catch {}
    });
  }

  apply(saved || (prefersLight ? "light" : "dark"), btn);
})();
