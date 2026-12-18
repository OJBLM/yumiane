/* Yumiane : script sorti du HTML pour la politique de securite de contenu (CSP).
   Meme code, meme place dans la page, aucun script inline. */
    (function () {
      function initMonParcours() {
        var band = document.getElementById("mon-parcours");
        if (!band) return;

        var slides = band.querySelectorAll("[data-slide]");
        var dots = band.querySelectorAll("[data-dot]");
        var prevBtn = band.querySelector("[data-prev]");
        var nextBtn = band.querySelector("[data-next]");
        if (!slides.length) return;

        var current = 0;
        var timer = null;
        var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        function goTo(index) {
          current = (index + slides.length) % slides.length;

          for (var i = 0; i < slides.length; i++) {
            if (i === current) {
              slides[i].classList.add("is-active");
            } else {
              slides[i].classList.remove("is-active");
            }
          }

          for (var j = 0; j < dots.length; j++) {
            var isCurrent = j === current;
            dots[j].classList.toggle("is-active", isCurrent);
            dots[j].setAttribute("aria-selected", isCurrent ? "true" : "false");
          }
        }

        function startTimer() {
          if (timer) {
            clearInterval(timer);
            timer = null;
          }
          if (!reducedMotion) {
            timer = setInterval(function () {
              goTo(current + 1);
            }, 6500);
          }
        }

        if (prevBtn) {
          prevBtn.addEventListener("click", function (e) {
            e.preventDefault();
            goTo(current - 1);
            startTimer();
          });
        }

        if (nextBtn) {
          nextBtn.addEventListener("click", function (e) {
            e.preventDefault();
            goTo(current + 1);
            startTimer();
          });
        }

        for (var d = 0; d < dots.length; d++) {
          (function (btn) {
            btn.addEventListener("click", function (e) {
              e.preventDefault();
              var targetIndex = parseInt(btn.getAttribute("data-dot"), 10);
              if (!isNaN(targetIndex)) {
                goTo(targetIndex);
                startTimer();
              }
            });
          })(dots[d]);
        }

        band.addEventListener("mouseenter", function () {
          if (timer) {
            clearInterval(timer);
            timer = null;
          }
        });

        band.addEventListener("mouseleave", startTimer);

        goTo(0);
        startTimer();
      }

      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initMonParcours);
      } else {
        initMonParcours();
      }
    })();
  