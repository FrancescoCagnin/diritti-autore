let isDark;
// check if the user has a preference for dark mode and if so, set the theme for the button
if (localStorage.getItem("isDark") === null && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  switchTheme(true);
  isDark = true;
} else {
  isDark = localStorage.getItem("isDark") === "true";
  switchTheme(isDark);
}


document
  .getElementById("theme-switcher-grid")
  .addEventListener("click", function () {
    const root = document.documentElement;
    isDark = !isDark;
    if (isDark) {
      localStorage.setItem("isDark", "true");
    } else {
      localStorage.setItem("isDark", "false");
    }
    switchTheme(isDark);
  });


function switchTheme(dark) {
  document.querySelector('html').classList.add( dark ? "dark" : "light");
  document.querySelector('html').classList.remove( dark ? "light" : "dark");
  if (dark) {
    document.getElementById("theme-switcher-grid").classList.add("night-theme");
  } else {
    document.getElementById("theme-switcher-grid").classList.remove("night-theme");
  }
}
