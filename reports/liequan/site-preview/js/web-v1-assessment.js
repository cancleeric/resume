/* web-v1-assessment.js — 專案評估表：5 步流程、client validation、UTM 歸因、receipt 狀態
 * 對應 WEB-C18/C26/C34-C36（fixture 模式）：
 *  - 成功／重複／失敗（retry)／timeout 皆有可辨識 receipt，不靜默丟單
 *  - Idempotency-Key（UUID）重送安全；dedupe 由後端依 duplicate_key 判定
 *  - 事件不含個資
 */
(function () {
  'use strict';

  var form = document.getElementById('wv1-assessment');
  if (!form) return;

  var totalSteps = parseInt(form.getAttribute('data-steps'), 10) || 5;
  var current = 1;

  // i18n round 2：EN 頁執行期字串雙語化（延用 hs-nav.js／anemone-widget.js 的
  // documentElement.lang 偵測慣例；zh 字串逐 byte 保留，行為不變）
  var isEn = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = isEn ? {
    fieldFallback   : 'This field',
    completeRequired: 'Please complete the required fields marked with *',
    lengthShort     : ' (insufficient length: ',
    lengthShortEnd  : ')',
    period          : '.',
    notReceived     : '(not received)',
    statusFallback  : 'Processing incomplete',
    submitBusy      : 'Submitting…',
    submitIdle      : 'Submit Assessment',
    submitFailed    : 'Submission failed: "',
    submitFailedMid : '" failed validation. Please review your answers and submit again.',
    someFields      : 'some fields',
    sysError        : 'Unexpected system response; submission incomplete. Please retry, or reach us by Email if it keeps failing.',
    netTimeout      : 'Network timeout; this application may not have been submitted. Please retry — if it results in a duplicate, we will reconcile it manually.',
  } : {
    fieldFallback   : '此欄位',
    completeRequired: '請完成標示 * 的必填欄位',
    lengthShort     : '（字數不足：',
    lengthShortEnd  : '）',
    period          : '。',
    notReceived     : '（未取得）',
    statusFallback  : '處理未完成',
    submitBusy      : '送出中…',
    submitIdle      : '送出評估',
    submitFailed    : '送出失敗：「',
    submitFailedMid : '」未通過驗證，請檢查內容後再送出。',
    someFields      : '部分欄位',
    sysError        : '系統回應異常，送出尚未完成；請重試，若持續失敗請改以 Email 與我們聯繫。',
    netTimeout      : '網路逾時，本次申請可能未送出；請重試，若造成重複我們會人工對帳。',
  };

  // ── UTM 歸因（首次進站寫 sessionStorage，WEB-C10）────────────────
  function captureAttribution() {
    try {
      var stored = sessionStorage.getItem('wv1_attr');
      if (stored) return JSON.parse(stored);
      var params = new URLSearchParams(location.search);
      var attr = {
        source: params.get('utm_source') || '',
        medium: params.get('utm_medium') || '',
        campaign: params.get('utm_campaign') || '',
        content: params.get('utm_content') || '',
        term: params.get('utm_term') || '',
        landing_id: location.pathname + '|' + new Date().toISOString().slice(0, 10),
        referrer: document.referrer || '',
      };
      sessionStorage.setItem('wv1_attr', JSON.stringify(attr));
      return attr;
    } catch (e) {
      return { source: '', medium: '', campaign: '', content: '', term: '', landing_id: '', referrer: '' };
    }
  }
  var attr = captureAttribution();

  // 客戶端同意時間戳（WEB-C41 §2-0 gap；12-privacy-consent.md：consent 需
  // 客戶端＋伺服端雙時間戳）。勾選當下記 ISO8601；取消勾選即作廢，重勾重記。
  // 瀏覽器重載還原已勾選態時 change 不觸發（codex R4）：初始即勾選者以載入
  // 當下時間近似（伺服端時間仍為同意事實主檔）。
  var consentedAtClient = '';
  form.querySelectorAll('input[name="consent"]').forEach(function (el) {
    el.addEventListener('change', function () {
      consentedAtClient = el.checked ? new Date().toISOString() : '';
    });
    if (el.checked && !consentedAtClient) {
      consentedAtClient = new Date().toISOString();
    }
  });

  function pushEvent(name, props) {
    window.dataLayer = window.dataLayer || [];
    var payload = { event: name };
    if (props) Object.keys(props).forEach(function (k) { payload[k] = props[k]; });
    window.dataLayer.push(payload);
  }

  // CSRF token（WEB-C36）：<meta name="csrf-token"> 由 assessment() 注入；
  // CI4 每次 POST 後輪替 token 並以 X-CSRF-TOKEN 回應 header 回傳，需即時更新。
  function csrfToken() {
    var m = document.querySelector('meta[name="csrf-token"]');
    return m ? m.getAttribute('content') : '';
  }
  function storeCsrf(res) {
    var t = res.headers.get('X-CSRF-TOKEN');
    var m = document.querySelector('meta[name="csrf-token"]');
    if (t && m) m.setAttribute('content', t);
  }

  // assessment_start：首次「使用者互動」才記（字典：Step1 開始；頁面載入不算），只記一次
  var started = false;
  function fireStartOnce() {
    if (started) return;
    started = true;
    var interest = form.querySelector('input[name="service_interest"]:checked');
    pushEvent('assessment_start', { page_type: 'assessment', service_interest: interest ? interest.value : '' });
  }
  form.addEventListener('input', fireStartOnce);
  form.addEventListener('change', fireStartOnce);

  // ── 步驟切換 ────────────────────────────────────────────────────
  // opts.scroll=false：切換後不捲動（載入與 422 回步顯示錯誤摘要時用，
  // 避免吃掉 H1／隱藏剛設好的錯誤摘要——WQ-17）。
  function showStep(n, opts) {
    opts = opts || {};
    current = n;
    form.querySelectorAll('.wv1-step').forEach(function (fs) {
      fs.hidden = parseInt(fs.getAttribute('data-step'), 10) !== n;
    });
    document.querySelectorAll('[data-step-indicator]').forEach(function (ind) {
      var i = parseInt(ind.getAttribute('data-step-indicator'), 10);
      ind.classList.toggle('is-active', i === n);
      ind.classList.toggle('is-done', i < n);
    });
    document.getElementById('wv1-prev').hidden = (n === 1);
    document.getElementById('wv1-next').hidden = (n === totalSteps);
    document.getElementById('wv1-submit').hidden = (n !== totalSteps);
    document.getElementById('wv1-error-summary').hidden = true;
    if (opts.scroll !== false) {
      var top = form.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  // 欄位顯示標籤（WQ-17）：錯誤訊息不洩漏內部欄位名（problem_summary 等）。
  // 標籤取自包覆 label 的第一個文字節點（「現在卡在哪裡？ *（至少 20 字）」取 *
  // 之前的主標）；radio 取 .wv1-radio strong；取不到回傳通用語（label 內文本身
  // 已由 view 依語系渲染，此處僅 fallback 需分流）。
  function fieldLabel(el) {
    var wrap = el.closest('label');
    if (wrap) {
      for (var i = 0; i < wrap.childNodes.length; i++) {
        var node = wrap.childNodes[i];
        if (node.nodeType === 3 && node.textContent.trim()) {
          return node.textContent.trim().split('*')[0].trim() || T.fieldFallback;
        }
      }
    }
    if (el.closest('.wv1-radio')) {
      var strong = el.closest('.wv1-radio').querySelector('strong');
      if (strong) return strong.textContent.trim();
    }
    return T.fieldFallback;
  }

  // ── 單步驗證 ────────────────────────────────────────────────────
  function validateStep(n) {
    var fs = form.querySelector('.wv1-step[data-step="' + n + '"]');
    if (!fs) return true;
    var firstInvalid = null;
    fs.querySelectorAll('input, select, textarea').forEach(function (el) {
      el.removeAttribute('aria-invalid');
      if (!el.checkValidity()) {
        el.setAttribute('aria-invalid', 'true');
        if (!firstInvalid) firstInvalid = el;
      }
    });
    var summary = document.getElementById('wv1-error-summary');
    if (firstInvalid) {
      summary.textContent = T.completeRequired +
        (firstInvalid.minLength > 0 && firstInvalid.value.length > 0
          ? T.lengthShort + fieldLabel(firstInvalid) + T.lengthShortEnd
          : '') + T.period;
      summary.hidden = false;
      firstInvalid.focus();
      return false;
    }
    summary.hidden = true;
    return true;
  }

  document.getElementById('wv1-next').addEventListener('click', function () {
    if (!validateStep(current)) return;
    pushEvent('assessment_step_complete', { page_type: 'assessment', step: current });
    if (current < totalSteps) showStep(current + 1);
  });
  document.getElementById('wv1-prev').addEventListener('click', function () {
    if (current > 1) showStep(current - 1);
  });

  // ── 送出 ────────────────────────────────────────────────────────
  function uuid() {
    return (crypto.randomUUID && crypto.randomUUID()) ||
      'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = Math.random() * 16 | 0;
        return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
      });
  }
  var idempotencyKey = uuid();

  function collect() {
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    Object.keys(attr).forEach(function (k) { data[k] = attr[k]; });
    data.idempotency_key = idempotencyKey;
    if (consentedAtClient) data.consented_at_client = consentedAtClient;
    return data;
  }

  var VALID_TIERS = { qualified: 1, needs_discovery: 1, nurture: 1 };
  // 收據狀態契約（CrmReceipt）：success | duplicate | retry | timeout
  var KNOWN_STATUS = { success: 1, duplicate: 1, retry: 1, timeout: 1 };
  // 收據狀態本地化（WQ-17）：訪客不直接看內部狀態碼（success／duplicate／timeout…）
  var STATUS_LABELS = isEn ? {
    success: 'Submitted',
    duplicate: 'Duplicate submission (this application already exists)',
    retry: 'Awaiting retry',
    timeout: 'Connection timed out',
  } : {
    success: '送出成功',
    duplicate: '重複送出（此申請已存在）',
    retry: '待重試',
    timeout: '連線逾時',
  };
  // 非 success 收據的通用標題：duplicate／timeout／retry 不再只靠一行小字辨識狀態
  var STATUS_HEADINGS = isEn ? {
    duplicate: 'This application has already been submitted',
    retry: 'Submission incomplete',
    timeout: 'Submission incomplete',
  } : {
    duplicate: '此申請已送出過',
    retry: '送出尚未完成',
    timeout: '送出尚未完成',
  };
  function showReceipt(res) {
    form.hidden = true;
    var box = document.getElementById('wv1-receipt');
    box.hidden = false;
    // 僅在 success receipt 且後端回傳有效適配等級時才顯示對應結論面板；
    // retry／timeout／duplicate／網路失敗一律不冒稱等級（codex review P2；frontend guard：
    // 即使後端誤附 tier 欄位，非 success 狀態也不顯示面板）。
    var tier = (res.status === 'success' && res.tier && VALID_TIERS[res.tier]) ? res.tier : '';
    box.querySelectorAll('[data-tier]').forEach(function (d) {
      d.hidden = d.getAttribute('data-tier') !== tier;
    });
    var heading = document.getElementById('wv1-receipt-heading');
    if (heading) {
      heading.textContent = res.status === 'success' ? '' : (STATUS_HEADINGS[res.status] || T.statusFallback);
      heading.hidden = !heading.textContent;
    }
    document.getElementById('wv1-receipt-id').textContent = res.receipt_id || T.notReceived;
    document.getElementById('wv1-receipt-status').textContent = STATUS_LABELS[res.status] || T.statusFallback;
    document.getElementById('wv1-receipt-message').textContent = res.message || '';
    document.getElementById('wv1-retry').hidden = !res.retryable;
    // 表單隱藏後內容高度驟縮，原視窗位置可能落在頁尾——捲到收據頂端讓訪客看見結果（WQ-17）
    var top = box.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top: top, behavior: 'smooth' });
    pushEvent('assessment_receipt', { page_type: 'assessment', receipt_status: res.status, tier: tier });
  }

  // 送出中狀態（WQ-17）：主按鈕與導覽一併鎖定＋aria-busy，避免送出中切步驟改寫 payload
  var submitting = false;
  function setSubmitting(on) {
    submitting = on;
    var btn = document.getElementById('wv1-submit');
    btn.disabled = on;
    btn.textContent = on ? T.submitBusy : T.submitIdle;
    if (on) {
      btn.setAttribute('aria-busy', 'true');
      form.setAttribute('aria-busy', 'true');
    } else {
      btn.removeAttribute('aria-busy');
      form.removeAttribute('aria-busy');
    }
    ['wv1-prev', 'wv1-next'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.disabled = on;
    });
  }

  function sendAttempt(payload) {
    return fetch('/api/assessment/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-CSRF-TOKEN': csrfToken(),
      },
      body: JSON.stringify(payload),
    }).then(function (r) {
      storeCsrf(r);
      // 非 JSON 回應（CSRF 403 錯誤頁／500 HTML）回 null，統一交 handleResult 防禦
      return r.json().catch(function () { return null; })
        .then(function (j) { return { http: r.status, body: j }; });
    });
  }

  // 403＝CSRF token 過期（表單放置過久／session 重生）：重新 GET 本頁取新 token，
  // 讓「重試送出」真正可復原，而不是每次都撞 403（WQ-17 失敗復原）。單次、防迴圈。
  // EN 頁取 /en/project-assessment（token 為 session 級兩頁皆有效；取同語系頁
  // 保持語境一致，避免 EN 訪客流程夾帶 zh 頁請求）。
  function refreshCsrfToken() {
    return fetch((isEn ? '/en' : '') + '/project-assessment', { headers: { 'Accept': 'text/html' } })
      .then(function (r) { return r.text(); })
      .then(function (html) {
        var m = html.match(/name="csrf-token"\s+content="([0-9a-f]+)"/);
        var meta = document.querySelector('meta[name="csrf-token"]');
        if (m && m[1] && meta) {
          meta.setAttribute('content', m[1]);
          return true;
        }
        return false;
      })
      .catch(function () { return false; });
  }

  function handleResult(res, payload, allowCsrfRetry) {
    var body = (res.body && typeof res.body === 'object') ? res.body : {};
    // 422 伺服端驗證失敗：先回步（showStep 會清摘要）再顯示摘要——順序顛倒會吃掉
    // 錯誤訊息，使用者會以為送出成功（WQ-17 實測 bug）。文案用中文欄位標籤，
    // 不洩漏內部欄位名；伺服端訊息為 CI4 英文預設，不直接渲染給訪客。
    if (res.http === 422 && body.errors) {
      form.hidden = false;
      var first = Object.keys(body.errors)[0];
      // CSS.escape：errors key 現僅來自 $rules 白名單欄位，防未來擴充時的 selector 注入面
      var el = form.querySelector('[name="' + CSS.escape(first) + '"]');
      // Earlier answers can fail server validation too: reveal their step before focus.
      var errorStep = el ? el.closest('.wv1-step') : null;
      showStep(errorStep ? parseInt(errorStep.getAttribute('data-step'), 10) : totalSteps, { scroll: false });
      if (el) el.setAttribute('aria-invalid', 'true');
      var summary = document.getElementById('wv1-error-summary');
      summary.textContent = T.submitFailed + (el ? fieldLabel(el) : T.someFields) + T.submitFailedMid;
      summary.hidden = false;
      if (el && typeof el.focus === 'function') el.focus();
      return;
    }
    // 403 CSRF 過期：刷新 token 後自動重試一次（僅一次）；再失敗走可重試收據。
    // 回傳 promise 讓 submit() 的 finally 等整條重試鏈結束才解鎖按鈕，避免
    // 重試進行中又可點送出造成雙送（idempotency key 相同，後端 dedupe 仍會擋）
    if (res.http === 403 && allowCsrfRetry) {
      return refreshCsrfToken().then(function (ok) {
        if (ok) {
          return sendAttempt(payload).then(function (res2) { return handleResult(res2, payload, false); });
        }
        return handleResult({ http: 403, body: null }, payload, false);
      });
    }
    // 非契約回應（HTML 錯誤頁／JSON 缺 status 欄位）：一律視為可重試，
    // 不讓 CI4 英文系統訊息或空白狀態直接曝光（WQ-17 實測 403 顯示「狀態：」空值）。
    // hasOwnProperty 防原型鏈鍵（'constructor' 等）誤判為已知狀態
    if (!Object.prototype.hasOwnProperty.call(KNOWN_STATUS, body.status)) {
      body = {
        status: 'retry',
        receipt_id: null,
        message: T.sysError,
        retryable: true,
      };
    }
    // 事件字典：assessment_submit 含 result（qualified／needs_discovery／nurture）。
    // 僅 success receipt 才採計 tier——與 showReceipt 的 status guard 同源，
    // 避免 timeout／retry／duplicate 誤附 tier 時污染漏斗 Lead 口徑（codex review P2）。
    var evtTier = (body.status === 'success' && body.tier && VALID_TIERS[body.tier]) ? body.tier : 'unknown';
    pushEvent('assessment_submit', { page_type: 'assessment', result: evtTier });
    showReceipt(body);
  }

  function submit() {
    if (submitting) return;
    setSubmitting(true);
    var payload = collect();
    sendAttempt(payload)
      .then(function (res) { return handleResult(res, payload, true); })
      .catch(function () {
        pushEvent('assessment_submit', { page_type: 'assessment', result: 'unknown' });
        // 文案不宣稱「不會重複建立」：http 接線下逾時／部分寫入後重送無法保證
        // 冪等（CRM 無 Idempotency-Key）；承諾人工對帳（WEB-C11，codex R3 P2）。
        showReceipt({ status: 'timeout', receipt_id: null, message: T.netTimeout, retryable: true });
      })
      .finally(function () { setSubmitting(false); });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validateStep(current)) return;
    submit();
  });

  document.getElementById('wv1-retry').addEventListener('click', function () {
    // 同一 Idempotency-Key 重送 → 後端 dedupe 或安全重試
    document.getElementById('wv1-receipt').hidden = true;
    form.hidden = false;
    showStep(5);
    submit();
  });

  // 初次顯示不捲動（WQ-17）：捲動會把 H1「專案評估」推出視窗，
  // 訪客落地看到的是被 sticky header 遮住的頁面中段。
  // 初始按鈕文字依語系校正（view 靜態文字為 zh；zh 值與 view 逐 byte 相同、
  // 行為不變，EN 語境載入即與送出後復原文案一致）
  document.getElementById('wv1-submit').textContent = T.submitIdle;
  showStep(1, { scroll: false });
})();
