let isDark = false;
// check if the user has a preference for dark mode and if so, set the theme for the button
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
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
        document.querySelector('html').classList.add("dark");
        document.querySelector('html').classList.remove("light");
    } else {
        document.querySelector('html').classList.add("light");
        document.querySelector('html').classList.remove("dark");
    }
  });
