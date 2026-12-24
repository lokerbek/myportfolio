// Theme: follow the system setting until the visitor picks one.
const root = document.documentElement;
const themeToggle = document.querySelector("[data-theme-toggle]");

function saveTheme(theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}

function updateToggle() {
  themeToggle.textContent = root.dataset.theme === "dark" ? "Light theme" : "Dark theme";
}

if (themeToggle) {
  updateToggle();
  themeToggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    saveTheme(root.dataset.theme);
    updateToggle();
  });
}

// Contact: copy the email address.
const copyButton = document.querySelector("[data-copy]");

if (copyButton) {
  const label = copyButton.textContent;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copy);
      copyButton.textContent = "Email copied";
    } catch {
      copyButton.textContent = "Copy failed, select it above";
    }
    setTimeout(() => (copyButton.textContent = label), 2000);
  });
}

// Resume: open the print dialog, where the page can be saved as a PDF.
document.querySelector("[data-print]")?.addEventListener("click", () => window.print());

// 404: play the sound.
document.querySelector("[data-sound]")?.addEventListener("click", (event) => {
  new Audio(event.currentTarget.dataset.sound).play().catch(() => {});
});
