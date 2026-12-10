/* Page behaviour for the redesign: sticky header state, mobile drawer,
   reveal-on-scroll, count-up stats, post list tag chips, the aSPARK gates
   demo, the active table-of-contents entry and the copy-link button.
   Every part checks for its elements and no-ops without them. */
(function () {
    var $ = function (s, r) { return (r || document).querySelector(s); };
    var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---- Header ---- */
    var header = $("#site-header");
    function onScrollHeader() {
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
    }
    window.addEventListener("scroll", onScrollHeader, { passive: true });
    onScrollHeader();

    /* ---- Mobile drawer (opened by nav.js through aria-controls) ---- */
    var toggle = $("#menu-toggle");
    var drawer = $("#mobile-panel");
    if (toggle && drawer) {
        var closeDrawer = function () {
            if (toggle.getAttribute("aria-expanded") === "true") toggle.click();
        };
        new MutationObserver(function () {
            document.body.style.overflow = drawer.hidden ? "" : "hidden";
            if (!drawer.hidden) {
                var first = $("[data-drawer-close]", drawer);
                if (first) first.focus();
            }
        }).observe(drawer, { attributes: true, attributeFilter: ["hidden"] });
        drawer.addEventListener("click", function (e) {
            var closer = e.target.closest("[data-drawer-close]");
            if (e.target === drawer || closer || e.target.closest("a[href]")) {
                closeDrawer();
                if (closer) toggle.focus();
            }
        });
    }

    /* ---- Reveal on scroll ---- */
    var reveals = $$(".reveal");
    var show = function (el) {
        // Drop the class once shown, so hover transitions take over again.
        el.addEventListener("transitionend", function () {
            el.classList.remove("reveal", "is-in");
            el.style.transitionDelay = "";
        }, { once: true });
        el.classList.add("is-in");
    };
    if (!("IntersectionObserver" in window) || reduce) {
        reveals.forEach(function (el) { el.classList.remove("reveal"); });
    } else {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    io.unobserve(e.target);
                    show(e.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
        reveals.forEach(function (el, i) {
            el.style.transitionDelay = (i % 3) * 70 + "ms";
            io.observe(el);
        });
    }

    /* ---- Count-up stats ---- */
    if (!reduce && "IntersectionObserver" in window) {
        var cio = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                cio.unobserve(e.target);
                var el = e.target;
                var end = Number(el.getAttribute("data-count"));
                var t0 = performance.now();
                var tick = function (t) {
                    var p = Math.min((t - t0) / 1100, 1);
                    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
                    if (p < 1) requestAnimationFrame(tick);
                };
                tick(t0);
            });
        }, { threshold: 0.6 });
        $$("[data-count]").forEach(function (el) {
            el.textContent = "0";
            cio.observe(el);
        });
    }

    /* ---- Tag chips on the homepage post list ---- */
    var chips = $("[data-chips]");
    if (chips) {
        chips.hidden = false;
        var rows = $$(".posts .post-row");
        var count = $("[data-chips-count]");
        var setFilter = function (tag) {
            var n = 0;
            $$(".chip", chips).forEach(function (c) {
                c.setAttribute("aria-pressed", String(c.getAttribute("data-tag") === tag));
            });
            rows.forEach(function (row) {
                var ok = tag === "all" || row.getAttribute("data-tags").split(" ").indexOf(tag) !== -1;
                row.hidden = !ok;
                if (ok) n++;
            });
            if (count) {
                var tpl = chips.getAttribute(tag === "all" ? "data-count-all" : "data-count-tag");
                count.textContent = tpl.replace("{n}", n).replace("{tag}", tag);
            }
        };
        chips.addEventListener("click", function (e) {
            var b = e.target.closest(".chip");
            if (b) setFilter(b.getAttribute("data-tag"));
        });
    }

    /* ---- aSPARK gates demo ---- */
    $$("[data-gates]").forEach(function (feat) {
        var dots = $$(".gates i", feat);
        var g = 2;
        var hint = $(".feat__hint", feat);
        if (hint) hint.hidden = false;
        feat.classList.add("is-interactive");
        feat.addEventListener("click", function () {
            g = g >= dots.length ? 1 : g + 1;
            dots.forEach(function (d, k) { d.classList.toggle("on", k < g); });
        });
    });

    /* ---- Active table-of-contents entry ---- */
    var toc = $("[data-toc]");
    if (toc) {
        var links = $$("a", toc);
        var idOf = function (a) { return decodeURIComponent(a.hash.slice(1)); };
        var heads = links.map(function (a) { return document.getElementById(idOf(a)); }).filter(Boolean);
        var onScrollToc = function () {
            var cur = heads[0] && heads[0].id;
            heads.forEach(function (h) { if (h.getBoundingClientRect().top < 130) cur = h.id; });
            links.forEach(function (a) { a.classList.toggle("is-active", idOf(a) === cur); });
        };
        window.addEventListener("scroll", onScrollToc, { passive: true });
        onScrollToc();
    }

    /* ---- Copy link ---- */
    $$("[data-copy-link]").forEach(function (button) {
        button.addEventListener("click", function () {
            if (!navigator.clipboard) return;
            navigator.clipboard.writeText(button.getAttribute("data-copy-link")).then(function () {
                button.setAttribute("data-done", "");
                button.setAttribute("title", button.getAttribute("data-copied"));
                setTimeout(function () { button.removeAttribute("data-done"); }, 1600);
            });
        });
    });
})();
