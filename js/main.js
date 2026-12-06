/* ==========================================================
   hair room こむぎ  LP の動き
   ・スクロールで要素をふわっと表示
   ・よくある質問のアコーディオン
   ・ヘッダーの影 / スマホ固定予約ボタンの表示切り替え
   ========================================================== */
(function () {
  'use strict';

  // JS が動いていることを CSS に伝える
  document.documentElement.classList.remove('no-js');

  /* ---------- スクロールでふわっと表示 ---------- */
  var fadeItems = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    var fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px' });

    fadeItems.forEach(function (item) {
      fadeObserver.observe(item);
    });
  } else {
    fadeItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  }

  /* ---------- よくある質問（アコーディオン） ---------- */
  var faqButtons = document.querySelectorAll('.faq__q');

  faqButtons.forEach(function (button) {
    var answer = document.getElementById(button.getAttribute('aria-controls'));

    button.addEventListener('click', function () {
      var isOpen = button.getAttribute('aria-expanded') === 'true';

      if (isOpen) {
        // 閉じる：今の高さを固定してから 0 へ
        answer.style.height = answer.scrollHeight + 'px';
        answer.offsetHeight; // 再計算させてからアニメーション
        answer.style.height = '0px';
      } else {
        // 開く：中身の高さまで広げ、終わったら auto に戻す
        answer.style.height = answer.scrollHeight + 'px';
      }
      button.setAttribute('aria-expanded', String(!isOpen));
    });

    answer.addEventListener('transitionend', function () {
      if (button.getAttribute('aria-expanded') === 'true') {
        answer.style.height = 'auto';
      }
    });
  });

  /* ---------- ヘッダーの影・スマホ固定ボタン ---------- */
  var header = document.querySelector('.header');
  var fixedCta = document.querySelector('.fixed-cta');
  var hero = document.querySelector('.hero');
  var reserve = document.getElementById('reserve');
  var ticking = false;

  function updateOnScroll() {
    var scrollY = window.pageYOffset;

    header.classList.toggle('is-scrolled', scrollY > 10);

    // ファーストビューを過ぎたら表示、予約セクションが見えている間は隠す
    var heroBottom = hero.offsetTop + hero.offsetHeight;
    var reserveRect = reserve.getBoundingClientRect();
    var reserveVisible = reserveRect.top < window.innerHeight && reserveRect.bottom > 0;

    fixedCta.classList.toggle('is-show', scrollY > heroBottom - window.innerHeight * 0.5 && !reserveVisible);
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(updateOnScroll);
      ticking = true;
    }
  }, { passive: true });

  updateOnScroll();
})();
