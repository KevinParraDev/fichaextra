// Selector de idioma. El texto de las dos versiones está en el HTML;
// esto solo oculta la que no se eligió. Sin JavaScript se ven las dos.
(function () {
  var root = document.documentElement;
  function pick() {
    var p = new URLSearchParams(location.search).get("lang");
    if (p === "es" || p === "en") return p;
    try {
      var s = localStorage.getItem("fe-lang");
      if (s === "es" || s === "en") return s;
    } catch (e) {}
    return (navigator.language || "en").slice(0, 2).toLowerCase() === "es" ? "es" : "en";
  }
  function set(l) {
    root.setAttribute("data-lang", l);
    root.lang = l;
  }
  set(pick());
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-set-lang]");
    if (!b) return;
    var l = b.getAttribute("data-set-lang");
    set(l);
    try { localStorage.setItem("fe-lang", l); } catch (e2) {}
  });
})();
