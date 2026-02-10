const toggleButton = document.getElementById("themeToggle");
const rootElement = document.documentElement;

// Load saved theme from LocalStorage
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    rootElement.setAttribute("data-theme", savedTheme);
    updateButtonText(savedTheme);
}

// Toggle theme on button click
toggleButton.addEventListener("click", () => {
    const currentTheme = rootElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
        rootElement.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
        updateButtonText("light");
    } else {
        rootElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
        updateButtonText("dark");
    }
});

// Update button text/icon
function updateButtonText(theme) {
    toggleButton.textContent =
        theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
}
