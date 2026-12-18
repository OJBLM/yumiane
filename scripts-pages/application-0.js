/* Yumiane : script sorti du HTML pour la politique de securite de contenu (CSP).
   Meme code, meme place dans la page, aucun script inline. */
    (function () {
      var splash = document.getElementById("splash");
      if (!splash) return;
      var startedAt = Date.now();
      var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var minHold = reduced ? 700 : 2400;
      var maxWait = 3200;

      function hideSplash() {
        if (!splash || splash.dataset.closing) return;
        splash.dataset.closing = "1";
        splash.classList.add("meno-splash--out");
        setTimeout(function () {
          if (splash && splash.parentNode) splash.remove();
        }, 500);
      }

      var ready = Promise.race([
        new Promise(function (resolve) {
          if (document.readyState === "complete") resolve();
          else window.addEventListener("load", resolve, { once: true });
        }),
        new Promise(function (resolve) {
          setTimeout(resolve, maxWait);
        })
      ]);

      ready.then(function () {
        var remaining = Math.max(minHold - (Date.now() - startedAt), 0);
        setTimeout(hideSplash, remaining);
      });
    })();
  