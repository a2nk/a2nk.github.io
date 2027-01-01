// Aanx Code Blog ad loader: injects window.AANX_ADS (blog/ads-config.js) into ad slots.
(function () {
  var map = { "header": "header", "navbar": "navbar", "article-middle": "articleMiddle", "footer": "footer" };
  function inject(slot, code) {
    slot.innerHTML = "";
    var tpl = document.createElement("template");
    tpl.innerHTML = code;
    var nodes = Array.prototype.slice.call(tpl.content.childNodes);
    nodes.forEach(function (node) {
      if (node.nodeName === "SCRIPT") {
        var s = document.createElement("script");
        Array.prototype.forEach.call(node.attributes || [], function (a) { s.setAttribute(a.name, a.value); });
        s.text = node.textContent || "";
        slot.appendChild(s);
      } else {
        slot.appendChild(node);
      }
    });
    slot.classList.add("ad-slot-filled");
  }
  function run() {
    var cfg = window.AANX_ADS || {};
    document.querySelectorAll("[data-ad-slot]").forEach(function (slot) {
      var key = map[slot.getAttribute("data-ad-slot")];
      var code = key ? cfg[key] : "";
      if (code && String(code).trim()) inject(slot, String(code));
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
