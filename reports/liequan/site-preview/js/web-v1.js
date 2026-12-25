/* web-v1.js — 新版官網第一版：dataLayer 事件（WEB-C10/C38）＋案例篩選
 * 規則：事件不含個資；所有 CTA 由 data-event 觸發。
 */
(function () {
  'use strict';

  function pushEvent(name, props) {
    window.dataLayer = window.dataLayer || [];
    var payload = { event: name };
    if (props) {
      Object.keys(props).forEach(function (k) {
        if (props[k] !== null && props[k] !== undefined && props[k] !== '') payload[k] = props[k];
      });
    }
    window.dataLayer.push(payload);
  }

  // 首次進站歸因（WEB-C10）：任何頁面載入即捕捉並寫 sessionStorage，
  // 之後跳轉到評估表也不會流失 UTM／landing／referrer（codex review P2）。
  // web-v1-assessment.js 讀同一個鍵 'wv1_attr'。
  try {
    if (!sessionStorage.getItem('wv1_attr')) {
      var q = new URLSearchParams(location.search);
      sessionStorage.setItem('wv1_attr', JSON.stringify({
        source: q.get('utm_source') || '',
        medium: q.get('utm_medium') || '',
        campaign: q.get('utm_campaign') || '',
        content: q.get('utm_content') || '',
        term: q.get('utm_term') || '',
        landing_id: location.pathname + '|' + new Date().toISOString().slice(0, 10),
        referrer: document.referrer || '',
      }));
    }
  } catch (e) { /* sessionStorage 不可用時靜默略過，評估表腳本另有同等 fallback */ }

  // 頁面型別自動偵測（body 無標記時用 path 判斷）
  function pageType() {
    var p = location.pathname;
    if (p === '/' ) return 'home';
    if (p.indexOf('/services/') === 0) return 'service';
    if (p === '/platform') return 'service'; // 平台底層歸類為 service（事件字典 service_interest=platform）
    if (p === '/pricing') return 'pricing';
    if (p.indexOf('/cases/') === 0) return 'case'; // 僅 detail；/cases 索引不發 view_case
    if (p.indexOf('/project-assessment') === 0) return 'assessment';
    return 'page';
  }

  // data-page-type 標記在 <main> 上（非 body），故用 querySelector 找第一個標記元素
  var typedEl = document.querySelector('[data-page-type]');
  var p = location.pathname;
  var pt = (typedEl && typedEl.getAttribute('data-page-type')) || pageType();
  var viewProps = { page_type: pt };
  if (pt === 'service') {
    // 事件字典必填 service_interest（software_ai_development／automated_growth_marketing／ai_video_production／platform）
    viewProps.service_interest = (typedEl && typedEl.getAttribute('data-service-interest')) ||
      (p.indexOf('/services/') === 0 ? p.split('/')[2] : (p === '/platform' ? 'platform' : ''));
  }
  if (pt === 'case') {
    viewProps.case_id = (typedEl && typedEl.getAttribute('data-case-id')) ||
      (p.indexOf('/cases/') === 0 ? p.split('/')[2] : '');
  }
  var viewEvents = { home: 'view_home', service: 'view_service', pricing: 'view_pricing', case: 'view_case' };
  if (viewEvents[pt]) pushEvent(viewEvents[pt], viewProps);

  // CTA 點擊（委派：涵蓋動態內容）
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-event]') : null;
    if (!el) return;
    pushEvent(el.getAttribute('data-event'), {
      event_label: (el.textContent || '').trim().slice(0, 80),
      page_type: el.getAttribute('data-page-type') || pt,
      service_interest: el.getAttribute('data-service-interest') || undefined,
      dest: el.getAttribute('data-dest') || (el.getAttribute('href') || '').slice(0, 200),
    });
  });

  // 案例篩選（/cases）
  var chips = document.querySelectorAll('.wv1-chip[data-filter]');
  if (chips.length) {
    var caseStatus = document.querySelector('#wv1-case-status');
    var emptyCase = document.querySelector('#wv1-case-grid > .wv1-empty');
    function filterCases(chip) {
      var f = chip.getAttribute('data-filter');
      var count = 0;
      chips.forEach(function (c) {
        c.classList.remove('is-active');
        c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
      });
      chip.classList.add('is-active');
      document.querySelectorAll('#wv1-case-grid > [data-category]').forEach(function (card) {
        if (card.getAttribute('data-category') === 'empty') return;
        var show = (f === 'all') || (card.getAttribute('data-category') === f);
        card.style.display = show ? '' : 'none';
        if (show) count += 1;
      });
      if (emptyCase) emptyCase.style.display = count ? 'none' : '';
      if (caseStatus) {
        var countTemplate = caseStatus.getAttribute('data-count-template') || '顯示 {count} 個案例。';
        var countMessage = count === 1 ? (caseStatus.getAttribute('data-count-one') || countTemplate) : countTemplate;
        var emptyMessage = caseStatus.getAttribute('data-empty-message') || '目前沒有可公開的案例。';
        var separator = caseStatus.getAttribute('data-status-separator') || '：';
        caseStatus.textContent = chip.textContent.trim() + separator +
          (count ? countMessage.replace('{count}', String(count)) : emptyMessage);
      }
    }
    filterCases(chips[0]);
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        filterCases(chip);
        pushEvent('case_filter', { page_type: 'case', filter: chip.getAttribute('data-filter') });
      });
    });
  }
})();
