/* Responsive sticky stack and active installation tab */
(function () {
  var observer, observedHeader;
  function syncStickyStack() {
    var rdHeader = document.getElementById('rd-nav');
    var header = rdHeader || document.querySelector('.hs-nav');
    if (!header) return;
    if (observer && observedHeader !== header) {
      observer.observe(header);
      observedHeader = header;
    }
    // HS announcement is normal flow; only RD's fixed announcement stacks.
    var ann = rdHeader && document.getElementById('rd-ann');
    var announcementHeight = ann ? ann.getBoundingClientRect().height : 0;
    if (rdHeader) {
      header.style.top = announcementHeight + 'px';
      var navRow = header.querySelector(':scope > div');
      var menuStackHeight = announcementHeight + (navRow ? navRow.getBoundingClientRect().height : 0);
      document.documentElement.style.setProperty('--hs-mobile-menu-stack-height', menuStackHeight + 'px');
    }
    document.documentElement.style.setProperty('--hs-sticky-stack-height',
      (announcementHeight + header.getBoundingClientRect().height) + 'px');
  }
  function initStickyStack() {
    var ann = document.getElementById('rd-ann');
    if ('ResizeObserver' in window) {
      observer = new ResizeObserver(syncStickyStack);
      if (ann) observer.observe(ann);
    }
    syncStickyStack();
    // Footer loads theme-toggle before hs-nav; discover its one late insertion.
    if (!document.getElementById('rd-nav') && !document.querySelector('.hs-nav') && 'MutationObserver' in window) {
      var discovery = new MutationObserver(function () {
        syncStickyStack();
        if (document.querySelector('.hs-nav')) discovery.disconnect();
      });
      discovery.observe(document.body || document.documentElement, { childList: true, subtree: true });
    }
    if (ann && 'MutationObserver' in window) {
      new MutationObserver(syncStickyStack).observe(ann, { attributes: true, attributeFilter: ['class', 'style'] });
    } else if (ann) {
      // Run after inherited DOM-ready/click dismissal handlers, even without observers.
      setTimeout(syncStickyStack, 0);
      var close = document.getElementById('rd-ann-close');
      if (close) close.addEventListener('click', function () { setTimeout(syncStickyStack, 0); });
    }
    window.addEventListener('resize', syncStickyStack);
    var nav = document.querySelector('.install-subnav nav');
    var active = nav && nav.querySelector('.active');
    if (active) {
      active.setAttribute('aria-current', 'page');
      var itemRect = active.getBoundingClientRect();
      nav.scrollLeft = Math.max(0, nav.scrollLeft + itemRect.left - nav.getBoundingClientRect().left - (nav.clientWidth - itemRect.width) / 2);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initStickyStack);
  else initStickyStack();
})();

/* theme-toggle.js — redesign-20260426-v1 dark/light toggle */
(function () {
  var root = document.documentElement;

  function applyTheme(mode) {
    root.style.colorScheme = mode === 'light' ? 'light' : 'dark';
    if (mode === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
      document.body.classList.add('light');
      try { localStorage.setItem('hs_theme', 'light'); } catch (e) {}
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
      document.body.classList.remove('light');
      try { localStorage.setItem('hs_theme', 'dark'); } catch (e) {}
    }
  }

  function wireToggleBtn(btn) {
    if (!btn) return;
    btn.addEventListener('click', function () {
      applyTheme(root.classList.contains('dark') ? 'light' : 'dark');
    });
  }

  function tryWireHsToggle() {
    var btn = document.getElementById('hs-theme-toggle');
    if (btn && !btn._wired) { btn._wired = true; wireToggleBtn(btn); return true; }
    return false;
  }

  function initToggles() {
    /* header.php init script runs in <head> before <body> exists,
       so body.light may not have been applied yet — fix it now */
    var saved;
    // Persistence is optional; unavailable storage must not block controls.
    try { saved = localStorage.getItem('hs_theme'); } catch (e) {}
    if (saved === 'light' && document.body && !document.body.classList.contains('light')) {
      document.documentElement.classList.remove('dark');
      document.body.classList.add('light');
    }

    /* Wire toggle buttons */
    wireToggleBtn(document.getElementById('rd-theme-toggle'));
    if (!tryWireHsToggle()) {
      var obs = new MutationObserver(function () {
        if (tryWireHsToggle()) obs.disconnect();
      });
      obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
    }
  }

  /* DOMContentLoaded may have already fired (script loaded at bottom of body) */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initToggles);
  } else {
    initToggles();
  }
})();

/* Mobile hamburger menu */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('rd-menu-btn');
    var menu = document.getElementById('rd-mobile-menu');
    if (!btn || !menu) return;
    // Keep the existing collapse animation, but exclude closed links from focus/AT.
    menu.inert = menu.classList.contains('hidden-m');
    btn.addEventListener('click', function () {
      // toggle 回傳 true=class 仍在(選單隱藏)，false=已移除(選單展開)
      var isOpen = menu.classList.toggle('hidden-m') === false;
      menu.inert = !isOpen;
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    function dismissOnEscape(event) {
      if (event.key !== 'Escape' || menu.classList.contains('hidden-m')) return;
      event.preventDefault();
      menu.classList.add('hidden-m');
      menu.inert = true;
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
    btn.addEventListener('keydown', dismissOnEscape);
    menu.addEventListener('keydown', dismissOnEscape);
    menu.querySelectorAll('.hs-home-nav-products').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.add('hidden-m');
        menu.inert = true;
        btn.setAttribute('aria-expanded', 'false');
        // Leave the inert menu without scrolling; native #products navigation stays intact.
        btn.focus({ preventScroll: true });
      });
    });
  });
})();

/* Announcement dismiss */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var ann = document.getElementById('rd-ann');
    var closeBtn = document.getElementById('rd-ann-close');
    if (!ann) return;
    var dismissed;
    try { dismissed = localStorage.getItem('lf_ann_dismissed_v1'); } catch (e) {}
    if (dismissed === '1') {
      ann.classList.add('ann-hidden');
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        ann.classList.add('ann-hidden');
        try { localStorage.setItem('lf_ann_dismissed_v1', '1'); } catch (e) {}
      });
    }
  });
})();

/* Reveal on scroll — v2: immediate viewport detection */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }

    /* Step 1: 立即把目前在 viewport 內的元素加 .in，不等 observer callback */
    var vh = window.innerHeight || document.documentElement.clientHeight;
    els.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < vh && rect.bottom > 0) {
        el.classList.add('in');
      }
    });

    /* Step 2: 尚未顯示的才交給 IntersectionObserver */
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });

    els.forEach(function (el) {
      if (!el.classList.contains('in')) {
        io.observe(el);
      }
    });
  });
})();

/* Stat counter animation */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var targets = document.querySelectorAll('.stat-num');
    if (!('IntersectionObserver' in window)) return;
    var animate = function (el) {
      var txt = el.textContent;
      var match = txt.match(/^(\d+)(.*)$/);
      if (!match) return;
      var num = parseInt(match[1], 10);
      var suffix = match[2];
      var dur = 900;
      var start = performance.now();
      var step = function (t) {
        var p = Math.min(1, (t - start) / dur);
        var cur = Math.round(num * (1 - Math.pow(1 - p, 3)));
        el.textContent = cur + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          if (/^\d+[+%]?$/.test(e.target.textContent.trim())) animate(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    targets.forEach(function (t) { io.observe(t); });
  });
})();
