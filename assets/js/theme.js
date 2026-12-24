// Loaded in <head> so the page never flashes in the wrong theme.
(function () {
  let theme;
  try {
    theme = localStorage.getItem("theme");
  } catch {}
  if (theme !== "dark" && theme !== "light") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.dataset.theme = theme;
})();
