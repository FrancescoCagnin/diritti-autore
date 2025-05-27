let isDark = localStorage.getItem("isDark") === "true";

// check if the user has a preference for dark mode and if so, set the theme for the button
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches || isDark) {
  isDark = true;
  document.querySelector('html').classList.add("dark");
  document.querySelector('html').classList.remove("light");
  document.getElementById("theme-switcher-grid").classList.add("night-theme");
}

document
  .getElementById("theme-switcher-grid")
  .addEventListener("click", function () {
    this.classList.toggle("night-theme");
    isDark = !isDark;
    const root = document.documentElement;
    if (isDark) {
      localStorage.setItem("isDark", "true");
      document.querySelector('html').classList.add("dark");
      document.querySelector('html').classList.remove("light");
    } else {
      localStorage.setItem("isDark", "false");
      document.querySelector('html').classList.add("light");
      document.querySelector('html').classList.remove("dark");
    }
  });
