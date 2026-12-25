/**
 * AI Subsidy Assessment Result Page
 * Reads result from sessionStorage and renders UI.
 * Supports ?ref=<leadId> for shared result links (read-only mode).
 */
(function () {
    'use strict';

    var nodata   = document.getElementById('result-nodata');
    var content  = document.getElementById('result-content');
    var loading  = document.getElementById('result-loading');

    // ── Check for ?ref= shared link ──────────────────────────
    var urlParams = new URLSearchParams(window.location.search);
    var refId = urlParams.get('ref');

    if (refId) {
        // 從 public API 讀取分享的評估結果（唯讀模式）
        fetch('/api/ai-subsidy/lead/' + encodeURIComponent(refId) + '/public')
            .then(function (res) {
                if (!res.ok) throw new Error('not found');
                return res.json();
            })
            .then(function (d) {
                // 轉換為與 sessionStorage 相同的格式
                var mapped = {
                    score:       d.score,
                    success:     d.success_level,
                    topPlan:     d.top_plan,
                    answers:     d.answers,
                    plans:       [],
                    aiSolutions: [],
                };
                initPage(mapped, true /* readOnly */);
            })
            .catch(function () {
                if (loading) loading.style.display = 'none';
                nodata.classList.remove('d-none');
            });
        return;
    }

    // ── Normal flow: read from sessionStorage ────────────────
    var data = null;
    var resultSnapshot = null;
    var leadSnapshot = null;
    try {
        resultSnapshot = sessionStorage.getItem('aiSubsidyResult');
        leadSnapshot = sessionStorage.getItem('aiSubsidyLeadId');
        data = JSON.parse(resultSnapshot);
    } catch (e) { /* ignore */ }

    // A retained document must never combine result A with a later lead/result B.
    function currentLeadId() {
        try {
            if (leadSnapshot && /^[1-9]\d*$/.test(leadSnapshot) &&
                Number.isSafeInteger(Number(leadSnapshot)) &&
                sessionStorage.getItem('aiSubsidyResult') === resultSnapshot &&
                sessionStorage.getItem('aiSubsidyLeadId') === leadSnapshot) return leadSnapshot;
        } catch (e) { /* unavailable storage is not a current binding */ }
        return null;
    }

    if (!data || !data.score) {
        if (loading) loading.style.display = 'none';
        nodata.classList.remove('d-none');
        return;
    }

    initPage(data, false);

    function initPage(data, readOnly) {

    // i18n R5: 語系偵測（DOMContentLoaded 最頂部，function-scope 可見）
    var isEn = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;

    // ── a 類 UI 文字雙語物件 ──────────────────────────────
    var T = isEn ? {
        grantAmount      : 'Grant Amount:',
        deadline         : 'Deadline:',
        fitScore         : 'Fit Score',
        maintenanceTitle : 'AI Deep Report — Temporarily Under Maintenance',
        maintenanceDesc  : 'Please try again later or contact us for assistance.',
        streamError      : 'Connection interrupted. The report is incomplete. Please try again later or contact us for assistance.',
        emailInvalid     : 'Please enter a valid company email.',
        taxIdInvalid     : 'Business registration number must be 8 digits.',
        noRecord         : 'Assessment record not found. Please complete the assessment form again.',
        verifyingSpinner : 'Verifying…',
        verifyBtn        : '<i class="bi bi-shield-check me-1"></i>Verify &amp; Get Report',
        verifyFail       : 'Verification failed. Please check your details and try again.',
        otpHint          : 'A verification code has been sent to {email}. Please enter the 6-digit code.',
        networkError     : 'Network error. Please try again later.',
        otpInvalid       : 'Please enter a valid 6-digit code.',
        otpVerifyBtn     : 'Verify',
        otpVerifyFail    : 'Verification failed.',
        otpNetworkError  : 'Network error. Please try again.',
        shareTitle       : 'AI Grant Assessment Results',
        shareFitLabel    : 'Fit Score: ',
        shareTopLabel    : 'Top Program: '
    } : {
        grantAmount      : '補助金額：',
        deadline         : '申請截止：',
        fitScore         : '適合度',
        maintenanceTitle : 'AI 深度報告功能暫時維護中',
        maintenanceDesc  : '請稍後重試，或聯絡我們協助處理。',
        streamError      : '網路中斷，報告尚未完成。請稍後重試，或聯絡我們協助處理。',
        emailInvalid     : '請輸入有效的公司 Email',
        taxIdInvalid     : '統一編號必須為 8 位數字',
        noRecord         : '無法取得評估記錄，請重新填寫評估表單',
        verifyingSpinner : '驗證統編中…',
        verifyBtn        : '<i class="bi bi-shield-check me-1"></i>驗證並取得報告',
        verifyFail       : '驗證失敗，請確認資料後重試',
        otpHint          : '驗證碼已寄至 {email}，請輸入 6 位驗證碼',
        networkError     : '網路錯誤，請稍後重試',
        otpInvalid       : '請輸入 6 位數驗證碼',
        otpVerifyBtn     : '驗證',
        otpVerifyFail    : '驗證失敗',
        otpNetworkError  : '網路錯誤，請重試',
        shareTitle       : 'AI 補助評估結果',
        shareFitLabel    : '適合度：',
        shareTopLabel    : '推薦方案：'
    };

    // #7 loading animation: 3 秒後才顯示結果
    function showContent() {
        if (loading) loading.style.display = 'none';
        content.classList.remove('d-none');
    }
    setTimeout(showContent, 3000);

    var L = window.RESULT_LANG || {};

    var legacyScorePanel = document.querySelector('.hs-result-2col');
    if (legacyScorePanel) legacyScorePanel.style.display = 'none';

    // ── Score Ring Animation ──────────────────
    var scoreVal  = document.getElementById('score-value');
    var scoreRing = document.getElementById('score-ring');
    var target    = data.score;

    // Animate number
    var current = 0;
    var step = Math.max(1, Math.floor(target / 40));
    var timer = setInterval(function () {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        scoreVal.textContent = current;
        scoreRing.setAttribute('stroke-dasharray', current + ', 100');
    }, 30);

    // Color the ring
    if (target >= 70) scoreRing.setAttribute('stroke', '#198754');
    else if (target >= 45) scoreRing.setAttribute('stroke', '#ffc107');
    else scoreRing.setAttribute('stroke', '#dc3545');

    // ── Success Rate ──────────────────────────
    var successInfo = (L.success || {})[data.success] || L.success.mid;
    var badge = document.getElementById('success-badge');
    var desc  = document.getElementById('success-desc');
    badge.textContent = successInfo.label;
    badge.className = 'display-4 fw-bold mb-2 ' + successInfo.color;
    desc.textContent = successInfo.desc;

    // ── Recommended Plans ─────────────────────
    var plansCtn = document.getElementById('plans-container');
    var aiIcons = {
        sbir1:      'bi-star-fill text-primary',
        sbir2:      'bi-star-fill text-success',
        siir:       'bi-building text-info',
        aileap:     'bi-rocket-takeoff-fill text-warning',
        smedt:      'bi-shop text-secondary',
        svcai:      'bi-cup-hot-fill text-danger',
        sbir_cross: 'bi-diagram-3-fill text-primary',
        digital_ai: 'bi-cpu-fill text-info',
        citd:       'bi-gear-wide-connected text-success',
        ndc_ai:     'bi-lightbulb-fill text-warning'
    };

    // Stored/server-generated suggestions can contain retired programs and old caps.
    // Only the current verified catalog below may display grant recommendations.
    if (plansCtn && plansCtn.parentElement) plansCtn.parentElement.hidden = true;

    // ── AI Solutions ──────────────────────────
    var aiCtn = document.getElementById('ai-container');
    var aiSolIcons = {
        cs:  'bi-headset text-info',
        hr:  'bi-person-check text-success',
        qc:  'bi-shield-check text-primary',
        mkt: 'bi-megaphone text-warning',
        inv: 'bi-box-seam text-secondary',
        fin: 'bi-graph-up text-danger'
    };

    (data.aiSolutions || []).forEach(function (key) {
        var info = (L.ai || {})[key];
        if (!info) return;
        var icon = aiSolIcons[key] || 'bi-cpu text-primary';

        var col = document.createElement('div');
        col.className = 'col-md-6';
        col.innerHTML =
            '<div class="card h-100 border-0 shadow-sm p-3">' +
                '<div class="d-flex align-items-center gap-2 mb-2">' +
                    '<i class="bi ' + icon + ' fs-4"></i>' +
                    '<h6 class="fw-bold mb-0">' + info.name + '</h6>' +
                '</div>' +
                '<p class="small opacity-75 mb-0">' + info.desc + '</p>' +
            '</div>';
        aiCtn.appendChild(col);
    });

    // ── #6 GA4 Event Helper ───────────────────────────────
    function trackEvent(eventName, params) {
        if (typeof gtag === 'function') {
            gtag('event', eventName, params || {});
        }
    }

    // ── #6 Result page view event ─────────────────────────
    trackEvent('assessment_result_view', { score: data.score, success: data.success });

    // ── #4 Subsidy Cards ──────────────────────────────────
    var subsidyCardsSec = document.getElementById('subsidy-cards-section');
    var subsidyCardsEl  = document.getElementById('subsidy-cards');

    function isCurrentSubsidyPlan(plan, now) {
        if (!plan || ['open', 'rolling'].indexOf(plan.status) === -1) return false;
        now = now || new Date();
        if (!Number.isFinite(now.getTime())) return false;
        if (plan.deadline_at) {
            var cutoff = Date.parse(plan.deadline_at);
            return Number.isFinite(cutoff) && now.getTime() < cutoff;
        }
        if (!plan.deadline_iso) return plan.status === 'rolling';
        if (!/^\d{4}-\d{2}-\d{2}$/.test(plan.deadline_iso)) return false;
        var parsed = new Date(plan.deadline_iso + 'T00:00:00Z');
        if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== plan.deadline_iso) return false;
        var taiwanToday = new Date(now.getTime() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
        return plan.deadline_iso >= taiwanToday;
    }

    function subsidyText(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
            return {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c];
        });
    }

    function calcFit(plan, answers) {
        var score = 0, total = 0;
        var c = plan.criteria;
        if (c.industries) {
            total += 30;
            if (c.industries.indexOf(parseInt(answers.q1)) !== -1) score += 30;
        }
        if (c.max_employees) {
            total += 20;
            if (parseInt(answers.q2) <= 4) score += 20;
        }
        if (c.min_employees) {
            total += 10;
            if (parseInt(answers.q2) >= c.min_employees) score += 10;
        }
        if (c.min_years) {
            total += 15;
            if (parseInt(answers.q3) >= c.min_years) score += 15;
        }
        if (c.max_years) {
            total += 15;
            if (parseInt(answers.q3) <= c.max_years) score += 15;
        }
        if (c.min_revenue) {
            total += 20;
            if (parseInt(answers.q4) >= c.min_revenue) score += 20;
        }
        if (c.max_digital) {
            total += 15;
            if (parseInt(answers.q5) <= c.max_digital) score += 15;
        }
        if (c.pain_points && answers.q6) {
            total += 10;
            var pains = Array.isArray(answers.q6) ? answers.q6.map(Number) : [parseInt(answers.q6)];
            if (c.pain_points.some(function (p) { return pains.indexOf(p) !== -1; })) score += 10;
        }
        return total > 0 ? Math.round(score / total * 100) : 50;
    }

    function renderSubsidyCard(plan, fitScore) {
        var color = fitScore >= 70 ? 'success' : fitScore >= 40 ? 'warning' : 'secondary';
        var textClass = fitScore >= 40 && fitScore < 70 ? 'text-dark' : '';
        var title = isEn ? (plan.name_en || plan.name) : plan.name;
        var description = isEn ? (plan.description_en || plan.description) : plan.description;
        var amount = isEn ? (plan.amount_en || plan.amount) : plan.amount;
        var deadline = isEn ? (plan.deadline_en || plan.deadline) : plan.deadline;
        var hasCriteria = plan.criteria && Object.keys(plan.criteria).length > 0;
        var source = /^https:\/\//.test(plan.source_url || '') ?
            '<a href="' + subsidyText(plan.source_url) + '" target="_blank" rel="noopener noreferrer">' + (isEn ? 'Official source' : '官方公告／申請須知') + '</a>' : '';
        return '<div class="card border-0 shadow-sm mb-3">' +
            '<div class="card-body p-3">' +
            '<div class="d-flex justify-content-between align-items-start">' +
            '<div class="flex-grow-1 me-3">' +
            '<h6 class="fw-bold mb-1">' + subsidyText(title) + '</h6>' +
            '<p class="small opacity-75 mb-1">' + subsidyText(description) + '</p>' +
            '<div class="small"><strong>' + T.grantAmount + '</strong>' + subsidyText(amount) + '</div>' +
            '<div class="small opacity-50">' + T.deadline + subsidyText(deadline) + '</div>' +
            '<div class="small">' + source + '</div>' +
            '</div>' +
            '<div class="text-center flex-shrink-0">' +
            '<div class="badge bg-' + color + ' ' + textClass + ' px-2 py-2 d-block mb-1" style="font-size:1rem;min-width:52px;">' + (hasCriteria ? fitScore + '%' : (isEn ? 'Review required' : '資格待確認')) + '</div>' +
            '<div class="small opacity-50">' + (hasCriteria ? T.fitScore : (isEn ? 'Not an approval' : '非核准結果')) + '</div>' +
            '</div>' +
            '</div>' +
            '</div>' +
            '</div>';
    }

    if (subsidyCardsSec && subsidyCardsEl && data.answers) {
        var basePath = document.body.dataset.basepath || '';
        fetch('/data/subsidy-plans.json')
            .then(function (res) { return res.json(); })
            .then(function (plans) {
                var scored = plans.filter(function (p) { return isCurrentSubsidyPlan(p); }).map(function (p) {
                    return { plan: p, fit: calcFit(p, data.answers) };
                });
                scored.sort(function (a, b) { return b.fit - a.fit; });
                var recommended = scored;
                var html = '';
                recommended.forEach(function (item) {
                    html += renderSubsidyCard(item.plan, item.fit);
                });
                subsidyCardsEl.innerHTML = html;
                subsidyCardsSec.classList.remove('d-none');
            })
            .catch(function () { /* 靜默失敗，不顯示卡片區 */ });
    }

    // ── AI Deep Analysis Report ─────────────────────────
    var reportSection  = document.getElementById('ai-report-section');
    var reportLoading  = document.getElementById('ai-report-loading');
    var reportPreview  = document.getElementById('ai-report-preview');
    var reportTeaser   = document.getElementById('ai-report-teaser');
    var reportGate     = document.getElementById('ai-report-gate');
    var reportOtp      = document.getElementById('ai-report-otp');
    var reportSent     = document.getElementById('ai-report-sent');
    var reportLimit    = document.getElementById('ai-report-limit');
    var reportError    = document.getElementById('ai-report-error');
    var emailInput     = document.getElementById('ai-report-email');
    var taxIdInput     = document.getElementById('ai-report-taxid');
    var emailSendBtn   = document.getElementById('ai-report-send-btn');
    var gateError      = document.getElementById('ai-report-gate-error');
    var otpInput       = document.getElementById('ai-otp-input');
    var otpVerifyBtn   = document.getElementById('ai-otp-verify-btn');
    var otpError       = document.getElementById('ai-otp-error');
    var otpResendBtn   = document.getElementById('ai-otp-resend-btn');
    var otpHint        = document.getElementById('ai-otp-hint');

    var ANEMONE_URL    = window.ANEMONE_REPORT_URL || 'http://localhost:8920';
    var TEASER_CHARS   = 180; // 頁面顯示前 N 字，其餘需留 Email

    var fullReportText = '';
    var reportReady    = false;
    var reportFailed   = false;

    if (reportSection && data.answers) {
        checkAndFetchReport(data);
    }

    function checkAndFetchReport(resultData) {
        // Phase 1.4: 改呼叫本站後端 /api/report/status（避免跨域問題）
        // 後端再負責 health check anemone-api-production（3 秒 timeout）
        var statusUrl = '/api/report/status';

        // 支援 ?test=1 開發驗收模式
        if (new URLSearchParams(window.location.search).get('test') === '1') {
            statusUrl += '?test=1';
        }

        fetch(statusUrl)
            .then(function (res) {
                if (!res.ok) throw new Error('status HTTP ' + res.status);
                return res.json();
            })
            .then(function (status) {
                if (status.openclaw_available) {
                    // 狀態 A: OpenClaw 可用 → 顯示報告區塊，啟動 SSE 串流
                    reportSection.classList.remove('d-none');
                    fetchAIReport(resultData);
                } else {
                    // 狀態 B: OpenClaw 不可用 → 顯示維護中訊息
                    showOpenClawMaintenance();
                }
            })
            .catch(function () {
                // 無法取得狀態（網路錯誤）→ 靜默隱藏，不阻塞主流程
            });
    }

    function showOpenClawMaintenance() {
        if (!reportSection) return;
        reportSection.classList.remove('d-none');
        // 隱藏 loading spinner
        if (reportLoading) reportLoading.classList.add('d-none');
        // 顯示維護中訊息（複用 reportError 區塊）
        if (reportError) {
            reportError.innerHTML =
                '<i class="bi bi-tools me-2"></i>' +
                '<strong>' + T.maintenanceTitle + '</strong>，' +
                T.maintenanceDesc;
            reportError.classList.remove('d-none');
        }
    }

    function buildReportPrompt(resultData) {
        // i18n R5: 語系偵測，延用 hs-nav.js 慣例
        var isEn = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;

        var a = resultData.answers || {};

        // ── b 類 UI Map（雙語）────────────────────────────
        var industryMap = isEn
            ? {'1':'Manufacturing','2':'Services','3':'Retail / E-commerce','4':'Tech / IT','5':'Healthcare','6':'Construction','7':'Other'}
            : {'1':'製造業','2':'服務業','3':'零售/電商','4':'科技/資訊','5':'醫療','6':'營建','7':'其他'};
        var sizeMap = isEn
            ? {'1':'1–5','2':'6–20','3':'21–50','4':'51–200','5':'200+'}
            : {'1':'1-5人','2':'6-20人','3':'21-50人','4':'51-200人','5':'200人以上'};
        var yearsMap = isEn
            ? {'1':'Under 1 year','2':'1–3 years','3':'3–10 years','4':'10+ years'}
            : {'1':'未滿1年','2':'1-3年','3':'3-10年','4':'10年以上'};
        var revenueMap = isEn
            ? {'1':'Under NT$5M','2':'NT$5M–30M','3':'NT$30M–100M','4':'NT$100M–500M','5':'NT$500M+'}
            : {'1':'500萬以下','2':'500萬-3000萬','3':'3000萬-1億','4':'1-5億','5':'5億以上'};
        var painMap = isEn
            ? {'1':'Low customer service efficiency','2':'High labor costs','3':'Insufficient quality control','4':'Heavy administrative workload','5':'Limited marketing reach','6':'Other'}
            : {'1':'客服效率低','2':'人力成本高','3':'品質管控不足','4':'行政作業繁瑣','5':'行銷觸及不足','6':'其他'};
        var budgetMap = isEn
            ? {'1':'Under NT$100K','2':'NT$100K–500K','3':'NT$500K–1M','4':'NT$1M+','5':'Grant-dependent'}
            : {'1':'10萬以下','2':'10-50萬','3':'50-100萬','4':'100萬以上','5':'由補助決定'};
        var timelineMap = isEn
            ? {'1':'Within 1 month','2':'Within 3 months','3':'Within 6 months','4':'Just exploring'}
            : {'1':'1個月內','2':'3個月內','3':'半年內','4':'目前只是了解'};
        var grantMap = isEn
            ? {'1':'Yes, approved','2':'Yes, but rejected','3':'No prior experience'}
            : {'1':'有且通過','2':'有但未通過','3':'沒有'};

        var painsJoin  = isEn ? ', '  : '、';
        var painsFallback = isEn ? 'No specific pain points' : '無特別痛點';
        var unknownVal = isEn ? 'Unknown' : '未知';
        var pains = (Array.isArray(a.q6) ? a.q6 : []).map(function(p){ return painMap[p] || p; }).join(painsJoin) || painsFallback;

        return isEn ? buildPromptEn(a, industryMap, sizeMap, yearsMap, revenueMap, painMap, budgetMap, timelineMap, grantMap, pains, unknownVal)
                    : buildPromptZh(a, industryMap, sizeMap, yearsMap, revenueMap, painMap, budgetMap, timelineMap, grantMap, pains, unknownVal);
    }

    function buildPromptZh(a, industryMap, sizeMap, yearsMap, revenueMap, painMap, budgetMap, timelineMap, grantMap, pains, unknownVal) {
        return '你是一位台灣政府AI補助顧問，請根據以下企業資料，出具一份正式的「AI導入補助評估報告」。\n\n' +
            '【企業基本資料】\n' +
            '產業別：' + (industryMap[a.q1] || unknownVal) + '\n' +
            '員工規模：' + (sizeMap[a.q2] || unknownVal) + '\n' +
            '成立年數：' + (yearsMap[a.q3] || unknownVal) + '\n' +
            '年營業額：' + (revenueMap[a.q4] || unknownVal) + '\n' +
            '目前數位化程度：' + (a.q5 || 3) + '/5\n' +
            '核心痛點：' + pains + '\n' +
            'AI認知程度：' + (a.q7 || 3) + '/5\n' +
            'AI導入預算：' + (budgetMap[a.q8] || unknownVal) + '\n' +
            '預計導入時程：' + (timelineMap[a.q9] || unknownVal) + '\n' +
            '過去申請補助經驗：' + (grantMap[a.q10] || unknownVal) + '\n\n' +
            '---\n\n' +
            '請依以下固定格式輸出，不可增減章節：\n\n' +
            '## 一、補助資格初步判斷\n說明該企業規模、年資、數位化基礎是否符合基本門檻，點出加分項與風險點（3-4句）。\n\n' +
            '## 二、推薦補助計畫（最多3個）\n每個計畫格式：\n**[計畫名稱]**\n- 補助上限：\n- 推薦理由：（1-2句）\n- 申請難度：低/中/高\n- 注意事項：（1句）\n\n' +
            '## 三、建議AI應用切入點\n根據痛點推薦1-2個最具ROI的AI應用，說明預期效益、導入成本區間、與補助搭配性。\n\n' +
            '## 四、申請成功率評估\n一段話（3-5句）給出高/中/低判斷並說明理由。\n\n' +
            '## 五、建議下一步行動\n條列3點具體行動，每點一句話，時間序由近到遠。\n\n' +
            '---\n只輸出報告本文，不加前言。使用繁體中文，語氣專業簡潔。';
    }

    function buildPromptEn(a, industryMap, sizeMap, yearsMap, revenueMap, painMap, budgetMap, timelineMap, grantMap, pains, unknownVal) {
        return 'You are a Taiwan government AI grant advisory specialist. Based on the company profile below, generate a formal "AI Adoption Grant Assessment Report".\n\n' +
            '[COMPANY PROFILE]\n' +
            'Industry: ' + (industryMap[a.q1] || unknownVal) + '\n' +
            'Headcount: ' + (sizeMap[a.q2] || unknownVal) + '\n' +
            'Years in Operation: ' + (yearsMap[a.q3] || unknownVal) + '\n' +
            'Annual Revenue: ' + (revenueMap[a.q4] || unknownVal) + '\n' +
            'Current Digitalization Level: ' + (a.q5 || 3) + '/5\n' +
            'Core Pain Points: ' + pains + '\n' +
            'AI Familiarity: ' + (a.q7 || 3) + '/5\n' +
            'AI Adoption Budget: ' + (budgetMap[a.q8] || unknownVal) + '\n' +
            'Implementation Timeline: ' + (timelineMap[a.q9] || unknownVal) + '\n' +
            'Prior Grant Experience: ' + (grantMap[a.q10] || unknownVal) + '\n\n' +
            'Please output the report using the following fixed structure — do not add, remove, or reorder sections:\n\n' +
            '## I. Eligibility Assessment\n' +
            'Assess whether the company\'s size, years in operation, and digitalization baseline meet the basic eligibility threshold. Highlight qualifying strengths and risk factors. (3–4 sentences)\n\n' +
            '## II. Recommended Grant Programs (up to 3)\n' +
            'For each program, use this format:\n' +
            '**[Program Name]**\n' +
            '- Maximum Grant Amount:\n' +
            '- Why Recommended: (1–2 sentences)\n' +
            '- Application Difficulty: Low / Medium / High\n' +
            '- Key Note: (1 sentence)\n\n' +
            '## III. Recommended AI Entry Points\n' +
            'Based on the identified pain points, recommend 1–2 AI applications with the strongest ROI. Include expected benefits, estimated implementation cost range, and alignment with available grants.\n\n' +
            '## IV. Success Rate Estimate\n' +
            'Provide an overall assessment (High / Medium / Low) with supporting rationale. (3–5 sentences)\n\n' +
            '## V. Recommended Next Steps\n' +
            'List 3 concrete actions in chronological order, one sentence each.\n\n' +
            '---\n' +
            'Output only the report body — no preamble. Write in English. Use a professional, concise tone.';
    }

    function showTeaseAndGate() {
        reportLoading.classList.add('d-none');
        reportPreview.textContent = fullReportText.slice(0, TEASER_CHARS);
        reportTeaser.classList.remove('d-none');
        reportGate.classList.remove('d-none');
        // #6 GA event
        trackEvent('assessment_ai_report_view');
    }

    function fetchAIReport(resultData) {
        fetch(ANEMONE_URL + '/api/report', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt:   buildReportPrompt(resultData),
                locale:   document.documentElement.lang || 'zh-TW',
                metadata: { score: resultData.score || 0 },
            }),
        }).then(function (res) {
            if (res.status === 503) { reportSection.classList.add('d-none'); return; }
            if (!res.ok) throw new Error('HTTP ' + res.status);

            var reader  = res.body.getReader();
            var decoder = new TextDecoder();
            var buffer  = '';
            var teaserShown = false;

            function read() {
                reader.read().then(function (result) {
                    if (result.done) {
                        reportReady = true;
                        if (!teaserShown) showTeaseAndGate();
                        return;
                    }
                    buffer += decoder.decode(result.value, { stream: true });
                    var lines = buffer.split('\n');
                    buffer = lines.pop();

                    lines.forEach(function (line) {
                        if (line.startsWith('data: ')) {
                            fullReportText += line.slice(6);
                            // 一旦累積夠 teaser 字數，顯示截斷預覽 + Email gate
                            if (!teaserShown && fullReportText.length >= TEASER_CHARS) {
                                teaserShown = true;
                                showTeaseAndGate();
                            }
                        }
                        if (line.startsWith('event: done')) {
                            reportReady = true;
                            if (!teaserShown) showTeaseAndGate();
                        }
                        if (line.startsWith('event: error')) {
                            if (!reportReady) throw new Error('SSE report error');
                        }
                    });
                    read();
                }).catch(function () {
                    // SSE 串流中途斷線（非 graceful done）
                    if (reportReady) return;
                    reportFailed = true;
                    if (fullReportText.length > 0) {
                        // 已收到部分內容 → 顯示已有的 teaser + 中斷提示
                        if (!teaserShown) showTeaseAndGate();
                        if (reportError) {
                            reportError.innerHTML =
                                '<i class="bi bi-wifi-off me-2"></i>' +
                                T.streamError;
                            reportError.classList.remove('d-none');
                        }
                    } else {
                        // 完全沒收到 → 維護中訊息
                        showOpenClawMaintenance();
                    }
                });
            }
            read();
        }).catch(function () {
            // fetch 本身失敗（anemone 不可達）→ 維護中訊息
            showOpenClawMaintenance();
        });
    }

    // ── Step 1: 送出 Email + 統編，申請 OTP ─────────────
    if (emailSendBtn) {
        emailSendBtn.addEventListener('click', function () {
            var email = (emailInput ? emailInput.value : '').trim();
            var taxId = (taxIdInput ? taxIdInput.value : '').replace(/\D/g, '');
            gateError.classList.add('d-none');

            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                gateError.textContent = T.emailInvalid;
                gateError.classList.remove('d-none');
                return;
            }
            if (taxId.length !== 8) {
                gateError.textContent = T.taxIdInvalid;
                gateError.classList.remove('d-none');
                return;
            }

            var leadId = currentLeadId();
            if (!leadId) {
                gateError.textContent = T.noRecord;
                gateError.classList.remove('d-none');
                return;
            }

            emailSendBtn.disabled = true;
            emailSendBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-1"></span>' + T.verifyingSpinner;

            fetch('/api/ai-subsidy/lead/' + leadId + '/request-otp', {
                method:  'POST',
                headers: { 'Content-Type': 'application/json' },
                body:    JSON.stringify({ email: email, tax_id: taxId }),
            }).then(function (res) { return res.json(); })
              .then(function (d) {
                  if (!currentLeadId()) {
                      emailSendBtn.disabled = false;
                      emailSendBtn.innerHTML = T.verifyBtn;
                      gateError.textContent = T.noRecord;
                      gateError.classList.remove('d-none');
                      return;
                  }
                  if (!d.ok) {
                      emailSendBtn.disabled = false;
                      emailSendBtn.innerHTML = T.verifyBtn;
                      gateError.textContent = d.message || T.verifyFail;
                      gateError.classList.remove('d-none');
                      return;
                  }
                  // 成功 → 進入 OTP 步驟
                  reportGate.classList.add('d-none');
                  if (otpHint) otpHint.textContent = T.otpHint.replace('{email}', email);
                  reportOtp.classList.remove('d-none');
              })
              .catch(function () {
                  emailSendBtn.disabled = false;
                  emailSendBtn.innerHTML = T.verifyBtn;
                  gateError.textContent = T.networkError;
                  gateError.classList.remove('d-none');
              });
        });
    }

    // ── Step 2: 驗證 OTP ──────────────────────────────
    if (otpVerifyBtn) {
        otpVerifyBtn.addEventListener('click', function () { doVerifyOtp(); });
    }
    if (otpInput) {
        otpInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') doVerifyOtp();
        });
    }
    if (otpResendBtn) {
        otpResendBtn.addEventListener('click', function () {
            reportOtp.classList.add('d-none');
            reportGate.classList.remove('d-none');
            emailSendBtn.disabled = false;
            emailSendBtn.innerHTML = T.verifyBtn;
        });
    }

    function doVerifyOtp() {
        var otp = (otpInput ? otpInput.value : '').trim();
        otpError.classList.add('d-none');
        if (!/^\d{6}$/.test(otp)) {
            otpError.textContent = T.otpInvalid;
            otpError.classList.remove('d-none');
            return;
        }

        var leadId = currentLeadId();
        if (!leadId) {
            otpError.textContent = T.noRecord;
            otpError.classList.remove('d-none');
            return;
        }

        otpVerifyBtn.disabled = true;
        otpVerifyBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-1"></span>';

        var basePath = document.body.dataset.basepath || '';

        fetch('/api/ai-subsidy/lead/' + leadId + '/verify-otp', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ otp: otp }),
        }).then(function (res) { return res.json(); })
          .then(function (d) {
              if (!currentLeadId()) {
                  otpVerifyBtn.disabled = false;
                  otpVerifyBtn.textContent = T.otpVerifyBtn;
                  otpError.textContent = T.noRecord;
                  otpError.classList.remove('d-none');
                  return;
              }
              if (!d.ok) {
                  otpVerifyBtn.disabled = false;
                  otpVerifyBtn.textContent = T.otpVerifyBtn;
                  otpError.textContent = d.message || T.otpVerifyFail;
                  otpError.classList.remove('d-none');
                  return;
              }
              // OTP 通過 → 送出報告
              reportOtp.classList.add('d-none');
              doSendReport();
          })
          .catch(function () {
              otpVerifyBtn.disabled = false;
              otpVerifyBtn.textContent = T.otpVerifyBtn;
              otpError.textContent = T.otpNetworkError;
              otpError.classList.remove('d-none');
          });
    }

    // ── Step 3: 寄送完整報告 ──────────────────────────
    function doSendReport() {
        if (reportFailed) return;
        if (!reportReady || !fullReportText) {
            // 報告還沒生成完，等待
            var timer = setInterval(function () {
                if (reportFailed || !currentLeadId()) {
                    clearInterval(timer);
                    return;
                }
                if (reportReady && fullReportText) {
                    clearInterval(timer);
                    _callSendReport();
                }
            }, 500);
            return;
        }
        _callSendReport();
    }

    function _callSendReport() {
        var leadId   = currentLeadId();
        if (!leadId) {
            reportError.textContent = T.noRecord;
            reportError.classList.remove('d-none');
            return;
        }
        var basePath = document.body.dataset.basepath || '';

        // Reset independent outcomes before this attempt; acceptance is not inbox delivery.
        reportSent.classList.add('d-none');
        reportLimit.classList.add('d-none');
        reportError.classList.add('d-none');
        fetch('/api/ai-subsidy/lead/' + leadId + '/send-report', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ report: fullReportText }),
        }).then(function (res) {
              if (!res.ok) throw new Error('send-report HTTP failure');
              return res.json();
          })
          .then(function (d) {
              if (!currentLeadId()) {
                  reportError.textContent = T.noRecord;
                  reportError.classList.remove('d-none');
                  return;
              }
              if (!d || d.ok !== true) throw new Error('send-report rejected');
              if (d.sent === false && d.limit_exceeded === true) {
                  reportLimit.classList.remove('d-none');
              } else if (d.sent === true && !d.limit_exceeded) {
                  reportSent.textContent = isEn
                      ? 'The mail service accepted your report for sending. Inbox delivery is not confirmed.'
                      : '郵件服務已接受報告寄送；尚未確認收件匣是否收到。';
                  reportSent.classList.remove('d-none');
              } else {
                  throw new Error('send-report not accepted');
              }
          })
          .catch(function () {
              reportError.textContent = isEn
                  ? 'We could not confirm that the mail service accepted your report. Please contact us for assistance.'
                  : '無法確認郵件服務已接受報告寄送，請聯絡我們協助處理。';
              reportError.classList.remove('d-none');
          });
    }

    // ── #8 Share Button ───────────────────────────────────
    var shareBtn   = document.getElementById('share-btn');
    var shareToast = document.getElementById('share-toast');

    if (shareBtn) {
        shareBtn.addEventListener('click', function () {
            var leadId = readOnly ? refId : currentLeadId();
            if (!leadId) return;
            var basePath = document.body.dataset.basepath || '';
            var origin   = window.location.origin;

            // Shared reports never advertise a cached, unverified or closed quiz plan.

            var shareUrl = leadId
                ? (origin + basePath + '/ai-subsidy/result?ref=' + encodeURIComponent(leadId))
                : (origin + basePath + '/ai-subsidy/result');

            // Step 7: 分享 OG 文字雙語
            var shareText = [
                T.shareTitle,
                isEn ? 'Program eligibility and availability require official review.' : '方案資格及受理狀態請以官方公告與審查為準。',
                (isEn ? 'Full Report: ' : '詳細結果：') + shareUrl,
            ].join('\n');

            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(shareText).then(function () {
                    if (readOnly || currentLeadId()) showShareToast();
                }).catch(function () {
                    fallbackCopy(shareText);
                });
            } else {
                fallbackCopy(shareText);
            }
        });
    }

    function fallbackCopy(text) {
        if (!readOnly && !currentLeadId()) return;
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity  = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        try { document.execCommand('copy'); } catch (e) { /* ignore */ }
        document.body.removeChild(ta);
        showShareToast();
    }

    function showShareToast() {
        if (!shareToast) return;
        shareToast.classList.remove('d-none');
        setTimeout(function () { shareToast.classList.add('d-none'); }, 3000);
    }

    } // end initPage

})();
