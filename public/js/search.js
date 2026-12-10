/* Search overlay. The header link points at #search, so without JavaScript
   the overlay still opens via :target and submits to the results page. With
   JavaScript it opens on click or Cmd/Ctrl+K and shows live Pagefind hits. */
(function () {
    var overlay = document.getElementById("search");
    if (!overlay) return;
    var input = document.getElementById("search-input");
    var list = document.getElementById("search-live");
    var pagefind = null;
    var lastFocus = null;
    var seq = 0;

    function load() {
        if (!pagefind) {
            pagefind = import(list.getAttribute("data-pagefind"))
                .then(function (pf) { pf.init(); return pf; })
                .catch(function () { return null; });
        }
        return pagefind;
    }

    function open() {
        lastFocus = document.activeElement;
        overlay.classList.add("is-open");
        document.body.style.overflow = "hidden";
        input.value = "";
        list.innerHTML = "";
        load();
        setTimeout(function () { input.focus(); }, 30);
    }

    function close() {
        overlay.classList.remove("is-open");
        document.body.style.overflow = "";
        if (location.hash === "#search") {
            history.replaceState(null, "", location.pathname + location.search);
        }
        if (lastFocus) lastFocus.focus();
    }

    function esc(s) {
        return String(s).replace(/[&<>"]/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c];
        });
    }

    function row(hit) {
        return "<li><a href=\"" + esc(hit.url) + "\"><b>" + esc(hit.meta.title || hit.url) +
            "</b><span>" + hit.excerpt + "</span></a></li>";
    }

    function render() {
        var term = input.value.trim();
        var my = ++seq;
        if (!term) {
            list.innerHTML = "";
            return;
        }
        load().then(function (pf) {
            if (!pf) return null;
            return pf.debouncedSearch(term, {}, 200);
        }).then(function (search) {
            if (!search || my !== seq) return null;
            return Promise.all(search.results.slice(0, 8).map(function (r) { return r.data(); }));
        }).then(function (hits) {
            if (!hits || my !== seq) return;
            list.innerHTML = hits.length
                ? hits.map(row).join("")
                : "<li class=\"search__empty\">" + esc(list.getAttribute("data-empty")) + "</li>";
        });
    }

    document.addEventListener("click", function (e) {
        if (e.target.closest("[data-search-open]")) {
            e.preventDefault();
            open();
        } else if (e.target.closest("[data-search-close]")) {
            e.preventDefault();
            close();
        }
    });

    input.addEventListener("input", render);

    document.addEventListener("keydown", function (e) {
        var isOpen = overlay.classList.contains("is-open");
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            if (isOpen) close(); else open();
        } else if (e.key === "Escape" && isOpen) {
            close();
        }
    });

    // Arriving with #search (shared no-JS link, back button): upgrade it.
    if (location.hash === "#search") open();
})();
