// Sprachwahl für Impressum und Datenschutz: zeigt den Block der gewählten Sprache
(function () {
  function setLang(lang) {
    if (!document.querySelector('[data-lang-block="' + lang + '"]')) lang = "de";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang-block]").forEach(function (el) {
      el.classList.toggle("on", el.getAttribute("data-lang-block") === lang);
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    try { localStorage.setItem("fred-lang", lang); } catch (e) {}
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang); });
  });
  var start = "";
  try { start = localStorage.getItem("fred-lang") || ""; } catch (e) {}
  if (!start) start = (navigator.language || "de").toLowerCase().indexOf("de") === 0 ? "de" : "en";
  setLang(start);
})();
