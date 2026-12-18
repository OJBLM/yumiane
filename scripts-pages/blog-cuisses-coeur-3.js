/* Yumiane : script sorti du HTML pour la politique de securite de contenu (CSP).
   Meme code, meme place dans la page, aucun script inline. */
    (function () {
      function initObservationsSpinner() {
        var sections = document.querySelectorAll("[data-observations]");
        if (!sections.length) return;

        for (var s = 0; s < sections.length; s++) {
          (function (section) {
            if (section.getAttribute("data-obs-initialized") === "true") return;
            section.setAttribute("data-obs-initialized", "true");

            var copies = section.querySelectorAll("[data-obs-copy]");
            var dots = section.querySelectorAll("[data-obs-dot]");
            var prevBtn = section.querySelector("[data-obs-prev]");
            var nextBtn = section.querySelector("[data-obs-next]");
            var statusEl = section.querySelector("[data-obs-status]");
            var total = copies.length;
            if (!total) return;

            var current = 0;
            var timer = null;
            var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

            function render(index) {
              current = (index + total) % total;

              for (var i = 0; i < copies.length; i++) {
                copies[i].classList.toggle("is-active", i === current);
              }

              for (var d = 0; d < dots.length; d++) {
                var active = d === current;
                dots[d].classList.toggle("is-active", active);
                dots[d].setAttribute("aria-selected", active ? "true" : "false");
              }

              if (statusEl) {
                statusEl.textContent = (current + 1) + " / " + total;
              }
            }

            function startTimer() {
              stopTimer();
              if (reducedMotion || total < 2) return;
              timer = setInterval(function () {
                render(current + 1);
              }, 5500);
            }

            function stopTimer() {
              if (timer) {
                clearInterval(timer);
                timer = null;
              }
            }

            if (prevBtn) {
              prevBtn.addEventListener("click", function () {
                render(current - 1);
                startTimer();
              });
            }

            if (nextBtn) {
              nextBtn.addEventListener("click", function () {
                render(current + 1);
                startTimer();
              });
            }

            for (var m = 0; m < dots.length; m++) {
              (function (dot) {
                var idx = parseInt(dot.getAttribute("data-obs-dot"), 10);
                dot.addEventListener("click", function () {
                  if (!isNaN(idx)) {
                    render(idx);
                    startTimer();
                  }
                });
              })(dots[m]);
            }

            section.addEventListener("mouseenter", stopTimer);
            section.addEventListener("mouseleave", startTimer);

            render(0);
            startTimer();
          })(sections[s]);
        }
      }

      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initObservationsSpinner);
      } else {
        initObservationsSpinner();
      }
    })();
  