/* Tutorial page: the current chapter in the list and "I've finished this chapter" ticks saved in this browser only. */
(function () {
    const STORE = "tutorial-finished";
    const narrow = window.matchMedia("(max-width: 999px)");

    /* On a phone the chapter list starts closed so the title is visible,
       and closes again once a chapter has been picked */
    const tocDetails = document.querySelector(".toc details");
    if (tocDetails && narrow.matches) tocDetails.open = false;

    /* On a wide screen the chapter list is always open and "Chapters" is
       only its title. The mouse can't fold it there, so the keyboard
       can't either, and the title is left out of the Tab order. If
       the window widens, for example a tablet turned sideways, a list folded
       on the narrow layout opens again instead of staying out of reach. */
    const tocSummary = tocDetails && tocDetails.querySelector("summary");
    if (tocSummary) {
        const fitToc = () => {
            if (narrow.matches) {
                tocSummary.removeAttribute("tabindex");
            } else {
                tocSummary.setAttribute("tabindex", "-1");
                tocDetails.open = true;
            }
        };
        tocSummary.addEventListener("click", (event) => {
            if (!narrow.matches) event.preventDefault();
        });
        narrow.addEventListener("change", fitToc);
        fitToc();
    }

    /* The chapter list: one entry per chapter, keyed by the chapter's id */
    const entries = new Map();
    document.querySelectorAll(".toc a[href^='#']").forEach((a) => {
        entries.set(a.getAttribute("href").slice(1), a.parentElement);
        a.addEventListener("click", () => {
            if (tocDetails && narrow.matches) tocDetails.open = false;
        });
    });

    /* Mark the chapter being read */
    const chapters = Array.from(document.querySelectorAll(".chapter[id]"));
    let current = null;
    let queued = false;

    function markCurrent() {
        queued = false;
        /* The chapter being read is the last one whose heading has passed
           the top third of the window. Above the introduction there is none. */
        const line = window.innerHeight * 0.3;
        let found = null;
        chapters.forEach((c) => {
            if (c.getBoundingClientRect().top <= line) found = c.id;
        });
        if (found === current) return;
        current = found;
        entries.forEach((li, id) => {
            const on = id === current;
            li.classList.toggle("active", on);
            if (on) li.firstElementChild.setAttribute("aria-current", "true");
            else li.firstElementChild.removeAttribute("aria-current");
        });
    }

    window.addEventListener("scroll", () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(markCurrent);
    }, { passive: true });
    window.addEventListener("resize", markCurrent);
    markCurrent();

    /* Finished chapters */
    let finished = [];
    /* Saved in the visitor's browser when they tick a chapter, because they
       asked for it. Unticking every chapter removes the saved item. */
    try { finished = JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (e) { finished = []; }
    if (!Array.isArray(finished)) finished = [];
    const boxes = document.querySelectorAll(".finished input");
    const progress = document.querySelector(".toc .progress");

    function show() {
        let count = 0;
        boxes.forEach((box) => {
            const id = box.closest(".chapter").id;
            const on = finished.includes(id);
            if (on) count += 1;
            box.checked = on;
            const li = entries.get(id);
            if (li) {
                li.classList.toggle("done", on);
                /* The filled point is only drawn, so screen readers hear
                   "finished" after the chapter's name instead. */
                const link = li.firstElementChild;
                let note = link.querySelector(".vh");
                if (on && !note) {
                    note = document.createElement("span");
                    note.className = "vh";
                    note.textContent = ", finished";
                    link.appendChild(note);
                } else if (!on && note) {
                    note.remove();
                }
            }
        });
        if (progress) {
            progress.textContent = count ? count + " of " + boxes.length + " tutorials finished" : "";
        }
    }

    function save() {
        try {
            if (finished.length) localStorage.setItem(STORE, JSON.stringify(finished));
            else localStorage.removeItem(STORE);
        } catch (e) {}
    }

    boxes.forEach((box) => {
        box.addEventListener("change", () => {
            const id = box.closest(".chapter").id;
            finished = finished.filter((f) => f !== id);
            if (box.checked) finished.push(id);
            save();
            show();
        });
    });

    show();
})();
