// Panel Ads Aanx is-a.dev loader: config from Worker first, static fallback.
(function () {
  var WORKER = "https://aanx-ads-panel.aank-altcoin.workers.dev/api/ads";
  var map = { "header": "header", "navbar": "navbar", "article-middle": "articleMiddle", "footer": "footer" };
  function inject(slot, code) {
    slot.innerHTML = "";
    var tpl = document.createElement("template");
    tpl.innerHTML = code;
    Array.prototype.slice.call(tpl.content.childNodes).forEach(function (node) {
      if (node.nodeName === "SCRIPT") {
        var s = document.createElement("script");
        Array.prototype.forEach.call(node.attributes || [], function (a) { s.setAttribute(a.name, a.value); });
        s.text = node.textContent || "";
        slot.appendChild(s);
      } else { slot.appendChild(node); }
    });
    slot.classList.add("ad-slot-filled");
  }
  function run(cfg) {
    document.querySelectorAll("[data-ad-slot]").forEach(function (slot) {
      var key = map[slot.getAttribute("data-ad-slot")];
      var code = key ? cfg[key] : "";
      if (code && String(code).trim()) inject(slot, String(code));
    });
  }
  function start() {
    var fallback = window.AANX_ADS || {};
    if (!window.fetch) { run(fallback); return; }
    fetch(WORKER, { credentials: "omit" })
      .then(function (r) { if (!r.ok) throw new Error("ads worker " + r.status); return r.json(); })
      .then(function (cfg) { run(cfg || fallback); })
      .catch(function () { run(fallback); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
