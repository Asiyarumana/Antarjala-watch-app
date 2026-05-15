(function () {
  var STORAGE_KEY = "ajw_ui_theme";

  function getTheme() {
    var stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
    return "dark";
  }

  function applyTheme(theme) {
    var root = document.documentElement;
    root.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode (sun)" : "Switch to dark mode (moon)"
      );
      btn.setAttribute("data-mode", theme);
    }
  }

  function toggle() {
    var next = getTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    document.body.classList.add("theme-transitioning");
    window.setTimeout(function () {
      document.body.classList.remove("theme-transitioning");
    }, 320);
  }

  window.AJWTheme = {
    init: function () {
      applyTheme(getTheme());
      var btn = document.getElementById("theme-toggle");
      if (btn) btn.addEventListener("click", toggle);
    },
    getTheme: getTheme,
    toggle: toggle
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      window.AJWTheme.init();
    });
  } else {
    window.AJWTheme.init();
  }
})();
