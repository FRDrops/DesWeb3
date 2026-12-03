(function () {
  'use strict';

  var box = document.querySelector('.hero__mascot--slider');
  if (!box) return;
  var imgs = Array.prototype.slice.call(box.querySelectorAll('img'));
  if (imgs.length < 2) return;

  var idx = 0;
  var DURATION = 550;
  var INTERVAL = 3000;
  var EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

  imgs.forEach(function (img, i) {
    if (i === 0) {
      img.classList.add('is-active');
      img.style.opacity = '1';
      img.style.transform = 'translateX(0)';
    } else {
      img.classList.remove('is-active');
      img.style.opacity = '0';
      img.style.transform = 'translateX(100%)';
    }
  });

  function nextSlide() {
    var prev = imgs[idx];
    idx = (idx + 1) % imgs.length;
    var next = imgs[idx];

    if (typeof prev.animate === 'function' && typeof next.animate === 'function') {
      var outAnim = prev.animate(
        [
          { transform: 'translateX(0)', opacity: 1 },
          { transform: 'translateX(-100%)', opacity: 0 }
        ],
        { duration: DURATION, easing: EASING, fill: 'forwards' }
      );
      outAnim.onfinish = function () {
        prev.classList.remove('is-active');
        prev.style.opacity = '0';
        prev.style.transform = 'translateX(100%)';
        outAnim.cancel();
      };

      next.classList.add('is-active');
      var inAnim = next.animate(
        [
          { transform: 'translateX(100%)', opacity: 0 },
          { transform: 'translateX(0)', opacity: 1 }
        ],
        { duration: DURATION, easing: EASING, fill: 'forwards' }
      );
      inAnim.onfinish = function () {
        next.style.opacity = '1';
        next.style.transform = 'translateX(0)';
        inAnim.cancel();
      };
    } else {
      prev.classList.remove('is-active');
      prev.style.opacity = '0';
      prev.style.transform = 'translateX(100%)';
      next.classList.add('is-active');
      next.style.opacity = '1';
      next.style.transform = 'translateX(0)';
    }
  }

  var timer = setInterval(nextSlide, INTERVAL);

  document.addEventListener('visibilitychange', function () {
    clearInterval(timer);
    if (!document.hidden) {
      timer = setInterval(nextSlide, INTERVAL);
    }
  });
})();
