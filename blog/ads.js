// Panel Ads Aanx is-a.dev loader: config from Worker first, static fallback.
// Empty slots stay hidden so no placeholder shows before ads are configured.
(function () {
  var WORKER = "https://aanx-ads-panel.aank-altcoin.workers.dev/api/ads";
  var map = { "header": "header", "navbar": "navbar", "article-middle": "articleMiddle", "footer": "footer" };
  function slots() { return document.querySelectorAll("[data-ad-slot]"); }
  function hideEmpty() {
    slots().forEach(function (slot) {
      if (!slot.classList.contains("ad-slot-filled")) slot.style.display = "none";
    });
  }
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
    slot.style.display = "";
  }
  function run(cfg) {
    slots().forEach(function (slot) {
      var key = map[slot.getAttribute("data-ad-slot")];
      var code = key ? cfg[key] : "";
      if (code && String(code).trim()) inject(slot, String(code));
      else slot.style.display = "none";
    });
  }
  function footerContact() {
    var footer = document.querySelector("footer.site .wrap");
    if (!footer || footer.querySelector('a[href="/blog/contact.html"]')) return;
    var terms = footer.querySelector('a[href="/blog/terms.html"]');
    if (!terms) return;
    var sep = document.createTextNode(" \u00B7 ");
    var link = document.createElement("a");
    link.href = "/blog/contact.html";
    link.textContent = "Contact";
    terms.after(sep, link);
  }
  function start() {
    hideEmpty();
    footerContact();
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
