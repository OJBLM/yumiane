/* Yumiane : script sorti du HTML pour la politique de securite de contenu (CSP).
   Meme code, meme place dans la page, aucun script inline. */
    (function () {
      var splash = document.getElementById("splash");
      if (!splash) return;
      var startedAt = Date.now();
      var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var minHold = reduced ? 400 : 1200;
      var hardCap = reduced ? 900 : 2500;

      function hideSplash() {
        var el = document.getElementById("splash");
        if (!el || el.dataset.closing) return;
        el.dataset.closing = "1";
        el.classList.add("meno-splash--out");
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        setTimeout(function () {
          if (el && el.parentNode) el.remove();
        }, 350);
      }

      setTimeout(hideSplash, hardCap);

      window.addEventListener("load", function () {
        var remaining = Math.max(minHold - (Date.now() - startedAt), 0);
        setTimeout(hideSplash, remaining);
      }, { once: true });
    })();
  