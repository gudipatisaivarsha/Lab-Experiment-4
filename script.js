// Get the theme toggle button
const themeToggle = document.getElementById("themeToggle");
// Track the current theme
let isDarkMode = false;
// Add click event to the theme button
themeToggle.addEventListener("click", function () {
    if (isDarkMode === false) {
        // Enable Dark Mode
        document.body.setAttribute("data-theme", dark");
        themeToggle.textContent = "☀️ Light Mode";
        isDarkMode = true;
    } else {
        // Enable Light Mode
        document.body.setAttribute("data-theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
        isDarkMode = false;
    }
});