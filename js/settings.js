
/* =====================================
   TRIPLY - SETTINGS JAVASCRIPT
   ===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // SETTINGS ELEMENTS
    // =====================================

    const settingsDrawer = document.getElementById("settingsDrawer");
    const settingsOverlay = document.getElementById("settingsOverlay");
    const settingsClose = document.getElementById("settingsClose");
    const settingsToggle = document.getElementById("settingsToggle");

    const settingsTheme = document.getElementById("settingsTheme");
    const defaultTravelers = document.getElementById("defaultTravelers");

    // Stop if this page doesn't contain the settings drawer.
    if (!settingsDrawer || !settingsOverlay) return;

    // =====================================
    // OPEN SETTINGS
    // =====================================

    function openSettings() {
        settingsDrawer.classList.add("active");
        settingsOverlay.classList.add("active");

        settingsDrawer.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    // =====================================
    // CLOSE SETTINGS
    // =====================================

    function closeSettings() {
        settingsDrawer.classList.remove("active");
        settingsOverlay.classList.remove("active");

        settingsDrawer.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    // =====================================
    // SETTINGS BUTTON EVENTS
    // =====================================

    if (settingsToggle) {
        settingsToggle.addEventListener("click", openSettings);
    }

    if (settingsClose) {
        settingsClose.addEventListener("click", closeSettings);
    }

    settingsOverlay.addEventListener("click", closeSettings);

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeSettings();
        }
    });

    // =====================================
    // LOAD SAVED SETTINGS
    // =====================================

    const savedTheme = localStorage.getItem("triply-theme") || "dark";
    const savedTravelers = localStorage.getItem("triply-default-travelers") || "2";

    if (settingsTheme) {
        settingsTheme.value = savedTheme;
    }

    if (defaultTravelers) {
        defaultTravelers.value = savedTravelers;
    }

    // =====================================
    // THEME SETTING
    // =====================================

    if (settingsTheme) {
        settingsTheme.addEventListener("change", () => {

            const selectedTheme = settingsTheme.value;

            document.documentElement.setAttribute(
                "data-theme",
                selectedTheme
            );

            localStorage.setItem("triply-theme", selectedTheme);

        });
    }

    // =====================================
    // DEFAULT TRAVELERS
    // =====================================

    if (defaultTravelers) {
        defaultTravelers.addEventListener("change", () => {

            localStorage.setItem(
                "triply-default-travelers",
                defaultTravelers.value
            );

        });
    }

});
