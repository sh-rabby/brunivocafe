/* ============================================================
   BRUNIVO — interactions (v2, dark brown rebuild)
   - sticky header + back-to-top
   - full-screen overlay menu (staggered slide-in)
   - hero letter-by-letter fade-up (explicit, with failsafe)
   - reveal-on-scroll via IntersectionObserver (+ tan wipe bars on images)
   - background stock videos (ambience / invitation / latte-art inset) with
     pause toggles and Unsplash poster fallbacks
   - dark reveal-wipe over the Invitation video on scroll
   - gallery fan-out on scroll
   - animated stat counters
   - testimonial slider (auto-advance + arrows + dots + "01 — 03" progress)
   - newsletter demo submit
   ============================================================ */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Sticky header + back to top ---------- */
  var header = $('.header');
  var toTop = $('.to-top');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 24);
    if (toTop) toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Full-screen overlay menu ---------- */
  var burger = $('.burger');
  var overlay = $('#overlay');
  var overlayClose = $('.overlay-close');
  function openOverlay() {
    if (!overlay) return;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (burger) burger.setAttribute('aria-expanded', 'true');
  }
  function closeOverlay() {
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (burger) burger.setAttribute('aria-expanded', 'false');
  }
  if (burger) burger.addEventListener('click', openOverlay);
  if (overlayClose) overlayClose.addEventListener('click', closeOverlay);
  if (overlay) {
    $$('a', overlay).forEach(function (a) {
      a.addEventListener('click', closeOverlay);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeOverlay();
    });
  }

  /* ---------- Active nav link on scroll ---------- */
  var navLinks = $$('.nav a');
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);
  function setActiveNav() {
    var pos = (window.scrollY || 0) + 140;
    var current = sections[0];
    sections.forEach(function (sec) { if (sec.offsetTop <= pos) current = sec; });
    navLinks.forEach(function (a) {
      a.classList.toggle('active', current && a.getAttribute('href') === '#' + current.id);
    });
  }
  window.addEventListener('scroll', setActiveNav, { passive: true });
  setActiveNav();

  /* ---------- Hero headline: letter-by-letter fade-up ---------- */
  function splitHero() {
    var h1 = $('.hero h1');
    if (!h1) return;
    var text = h1.textContent.replace(/\s+/g, ' ').trim();
    h1.innerHTML = '';
    var letters = [];
    text.split(' ').forEach(function (word, wi) {
      var wordSpan = document.createElement('span');
      wordSpan.style.whiteSpace = 'nowrap';
      word.split('').forEach(function (ch) {
        var l = document.createElement('span');
        l.className = 'hero-letter';
        l.textContent = ch;
        wordSpan.appendChild(l);
        letters.push(l);
      });
      h1.appendChild(wordSpan);
      if (wi < text.split(' ').length - 1) h1.appendChild(document.createTextNode(' '));
    });
    letters.forEach(function (l, i) {
      setTimeout(function () { l.classList.add('in'); }, 100 + i * 34);
    });
    // Failsafe: never leave hero letters hidden.
    setTimeout(function () {
      letters.forEach(function (l) { l.classList.add('in'); });
    }, 1200);
  }
  splitHero();

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
    // Failsafe: if anything is still hidden after 1.2s + load, show it.
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add('in-view'); });
    }, 1200);
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ---------- Gallery fan-out on scroll ---------- */
  ['#seasonalGallery', '#ambienceGallery'].forEach(function (sel) {
    var g = $(sel);
    if (!g) return;
    if (!('IntersectionObserver' in window)) { g.classList.add('fanned'); return; }
    var gio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          g.classList.add('fanned');
          gio.disconnect();
        }
      });
    }, { threshold: 0.25 });
    gio.observe(g);
    // Failsafe: never leave gallery photos hidden.
    setTimeout(function () { g.classList.add('fanned'); }, 2500);
  });

  /* ---------- Stat counters ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1600;
    var start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.firstChild.nodeValue = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var counters = $$('.stat-num[data-count]');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          animateCount(e.target);
          cio.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- Testimonial slider ---------- */
  var track = $('.testi-track');
  var slides = $$('.testi', track || document);
  var dotsWrap = $('.testi-dots');
  var prevBtn = $('.testi-prev');
  var nextBtn = $('.testi-next');
  var currentEl = $('.testi-current');
  var barFill = $('.testi-bar i');
  var index = 0;
  var timer = null;

  if (track && slides.length > 1) {
    // Build dots
    slides.forEach(function (_, i) {
      var d = document.createElement('button');
      d.type = 'button';
      d.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
      d.addEventListener('click', function () { goTo(i); restartAuto(); });
      dotsWrap.appendChild(d);
    });
    var dots = $$('button', dotsWrap);

    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function goTo(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + index * 100 + '%)';
      dots.forEach(function (d, di) { d.classList.toggle('active', di === index); });
      if (currentEl) currentEl.textContent = pad(index + 1);
      if (barFill) barFill.style.left = (index * (100 / slides.length)) + '%';
    }
    function restartAuto() {
      clearInterval(timer);
      timer = setInterval(function () { goTo(index + 1); }, 6000);
    }
    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(index - 1); restartAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(index + 1); restartAuto(); });

    // Pause auto-advance on hover / touch
    var shell = $('.testi-shell');
    if (shell) {
      shell.addEventListener('mouseenter', function () { clearInterval(timer); });
      shell.addEventListener('mouseleave', restartAuto);
      var touchX = null;
      shell.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
      shell.addEventListener('touchend', function (e) {
        if (touchX === null) return;
        var dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 40) { goTo(index + (dx < 0 ? 1 : -1)); restartAuto(); }
        touchX = null;
      }, { passive: true });
    }
    goTo(0);
    restartAuto();
  }

  /* ---------- Background videos: autoplay, pause toggles, poster fallback ---------- */
  var bgVideos = $$('video.video-bg, video.invite-bg, video.video-inset');
  bgVideos.forEach(function (v) {
    // If a clip fails to load, hide it so the Unsplash poster/fallback image shows.
    v.addEventListener('error', function () { v.style.display = 'none'; }, true);
    var src = v.querySelector('source');
    if (src) src.addEventListener('error', function () { v.style.display = 'none'; });
    // Muted autoplay should start on its own; retry once in case the browser
    // blocked the first attempt, and start it when it scrolls into view.
    function tryPlay() {
      if (v.style.display === 'none') return;
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    }
    tryPlay();
    if ('IntersectionObserver' in window) {
      var vio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) tryPlay(); });
      }, { threshold: 0.1 });
      vio.observe(v);
    }
  });
  $$('.video-pause').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var v = document.getElementById(btn.getAttribute('data-video'));
      if (!v) return;
      if (v.paused) {
        v.play();
        btn.textContent = '❚❚ Pause video';
        btn.setAttribute('aria-pressed', 'false');
      } else {
        v.pause();
        btn.textContent = '▶ Play video';
        btn.setAttribute('aria-pressed', 'true');
      }
    });
  });

  /* ---------- Dark reveal-wipe over the Invitation video ---------- */
  var invite = $('.invite');
  if (invite) {
    if ('IntersectionObserver' in window) {
      var iio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            invite.classList.add('in-view');
            iio.disconnect();
          }
        });
      }, { threshold: 0.2 });
      iio.observe(invite);
      setTimeout(function () { invite.classList.add('in-view'); }, 2500);
    } else {
      invite.classList.add('in-view');
    }
  }

  /* ---------- Newsletter (demo) ---------- */
  var form = $('.newsletter');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = $('input', form);
      var msg = $('.form-msg');
      if (input && input.value && input.value.indexOf('@') > -1) {
        if (msg) msg.textContent = 'Thank you — welcome to the collective. Fresh notes, monthly.';
        input.value = '';
      } else if (msg) {
        msg.textContent = 'Please enter a valid email address.';
      }
    });
  }

  /* ---------- Luxury motion (v3) ---------- */
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Gold scroll-progress bar */
  var progressFill = $('.scroll-progress i');
  var progressTicking = false;
  function updateProgress() {
    progressTicking = false;
    if (!progressFill) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    progressFill.style.width = pct + '%';
  }
  window.addEventListener('scroll', function () {
    if (!progressTicking) { progressTicking = true; requestAnimationFrame(updateProgress); }
  }, { passive: true });
  updateProgress();

  /* Parallax: hero content + video bands (rAF, passive, capped) */
  var parallaxEls = $$('[data-parallax]');
  if (!prefersReduced && parallaxEls.length) {
    var pxTicking = false;
    function updateParallax() {
      pxTicking = false;
      var vh = window.innerHeight;
      parallaxEls.forEach(function (el) {
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0;
        var scale = el.getAttribute('data-scale') || '';
        var rect = el.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        var offset = (rect.top + rect.height / 2 - vh / 2) * speed;
        offset = Math.max(-120, Math.min(120, offset));
        if (el.tagName === 'VIDEO') {
          /* Videos already run a Ken Burns transform animation, which would
             override an inline transform — parallax them via object-position
             instead, so both effects work together. */
          el.style.objectPosition = 'center ' + (50 + offset * 0.25).toFixed(1) + '%';
          return;
        }
        el.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)' + (scale ? ' scale(' + scale + ')' : '');
      });
    }
    window.addEventListener('scroll', function () {
      if (!pxTicking) { pxTicking = true; requestAnimationFrame(updateParallax); }
    }, { passive: true });
    updateParallax();
  }

  /* Marquee: slow down on hover, brief speed-up burst on hover-out */
  var ticker = $('.ticker');
  var tickerTrack = $('.ticker-track');
  if (ticker && tickerTrack && !prefersReduced) {
    var speedTimer = null;
    ticker.addEventListener('mouseenter', function () {
      clearTimeout(speedTimer);
      tickerTrack.style.animationDuration = '90s';
    });
    ticker.addEventListener('mouseleave', function () {
      clearTimeout(speedTimer);
      tickerTrack.style.animationDuration = '22s';
      speedTimer = setTimeout(function () { tickerTrack.style.animationDuration = '45s'; }, 1200);
    });
  }

  /* Marquee centre-image pulse: a gold glow travels along the ticker */
  var tickerImgs = $$('.ticker-track img');
  if (!prefersReduced && tickerImgs.length) {
    var pulseIdx = 0;
    setInterval(function () {
      tickerImgs.forEach(function (img) { img.classList.remove('ticker-pulse'); });
      var img = tickerImgs[pulseIdx % tickerImgs.length];
      if (img) img.classList.add('ticker-pulse');
      pulseIdx++;
      setTimeout(function () { if (img) img.classList.remove('ticker-pulse'); }, 1500);
    }, 2600);
  }

  /* Brew card cursor tilt (max 4deg) + glare that follows the cursor */
  if (!prefersReduced && window.matchMedia('(pointer:fine)').matches) {
    $$('.brew').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var ry = (px - 0.5) * 8;
        var rx = (0.5 - py) * 8;
        card.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-8px)';
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      });
      card.addEventListener('mouseleave', function () { card.style.transform = ''; });
    });
  }
})();
