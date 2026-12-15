// Blocking, same-origin script. Set the palette before the app stylesheet or React.
(() => {
  const root = document.documentElement;
  const valid = (value) => ["system", "light", "dark"].includes(value);
  let density = "default";
  let preference = "system";
  try {
    const savedDensity = localStorage.getItem("krondocs:density");
    if (savedDensity === "compact" || savedDensity === "comfortable") {
      density = savedDensity;
    }
    const current = localStorage.getItem("krondocs:theme");
    const legacy = valid(current) ? null : localStorage.getItem("blandskron:theme");
    preference = valid(current) ? current : valid(legacy) ? legacy : "system";
  } catch {
    // Storage may be disabled. The system preference still works.
  }
  const theme = preference === "system"
    ? (window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark")
    : preference;
  root.dataset.density = density;
  root.dataset.theme = theme;
  root.dataset.themePreference = preference;
  document.querySelector('meta[name="theme-color"]').content =
    theme === "dark" ? "#0d0d0d" : "#ffffff";
})();
