/*
 * Light and dark.
 *
 * The site is dark unless the visitor picks light with the switch in the top
 * bar. The choice is kept in their own browser, and a line at the top of
 * each page applies it before anything is drawn. Switching back to dark
 * removes the saved item.
 */
(function () {
    const button = document.querySelector(".theme-switch");
    const root = document.documentElement;

    function show() {
        const light = root.dataset.theme === "light";
        button.setAttribute("aria-checked", String(light));
        button.title = light ? "Switch to dark mode" : "Switch to light mode";
    }

    button.addEventListener("click", () => {
        const light = root.dataset.theme !== "light";
        if (light) root.dataset.theme = "light";
        else delete root.dataset.theme;
        try {
            if (light) localStorage.setItem("theme", "light");
            else localStorage.removeItem("theme");
        } catch (e) {}
        show();
    });

    button.hidden = false;
    show();
})();

// An earlier version of the site could save ticked tutorial chapters. Clear them.
try { localStorage.removeItem("tutorial-finished"); } catch (e) {}
