/* Yumiane : script sorti du HTML pour la politique de securite de contenu (CSP).
   Meme code, meme place dans la page, aucun script inline. */
    (function () {
      function initCommonPointsSpinner() {
        var section = document.querySelector("[data-common-points]");
        if (!section) return;

        var slides = section.querySelectorAll("[data-point-slide]");
        var copies = section.querySelectorAll("[data-point-copy]");
        var dots = section.querySelectorAll("[data-point-dot]");
        var prevBtn = section.querySelector("[data-point-prev]");
        var nextBtn = section.querySelector("[data-point-next]");
        var statusEl = section.querySelector("[data-point-status]");
        var total = Math.min(slides.length, copies.length);
        if (!total) return;

        var current = 0;
        var timer = null;
        var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        function render(index) {
          current = (index + total) % total;

          for (var i = 0; i < copies.length; i++) {
            copies[i].classList.toggle("is-active", i === current);
          }

          for (var j = 0; j < slides.length; j++) {
            slides[j].classList.toggle("is-active", j === current);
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
            var idx = parseInt(dot.getAttribute("data-point-dot"), 10);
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
      }

      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initCommonPointsSpinner);
      } else {
        initCommonPointsSpinner();
      }
    })();
  