/**
 * AI Subsidy Self-Assessment - Enhanced v2
 */
(function () {
    'use strict';

    const QUIZ_STEPS = 10;  // Q1-Q10 are scored questions
    const TOTAL_STEPS = 11; // Q11 is lead capture (unscored)
    let currentStep = 0;
    let autoAdvanceTimer = null;
    const answers = {};

    const introEl    = document.getElementById('assess-intro');
    const questionEl = document.getElementById('assess-question');
    const progressEl = document.getElementById('assess-progress');
    const barEl      = document.getElementById('assess-bar');
    const stepNumEl  = document.getElementById('assess-step-num');
    const prevBtn    = document.getElementById('btn-prev');
    const nextBtn    = document.getElementById('btn-next');
    const resultBtn  = document.getElementById('btn-result');
    const skipBtn    = document.getElementById('btn-skip');
    const startBtn   = document.getElementById('btn-start');
    const stepsEls   = document.querySelectorAll('.q-step');

    const timeHintEl = document.getElementById('assess-time-hint');

    // ── #6 GA4 Event Helper ───────────────────────────────
    function trackEvent(eventName, params) {
        if (typeof gtag === 'function') {
            gtag('event', eventName, params || {});
        }
    }

    function showStep(n) {
        // A manual navigation owns the new step; an older answer must not move it.
        if (autoAdvanceTimer !== null) {
            clearTimeout(autoAdvanceTimer);
            autoAdvanceTimer = null;
        }
        currentStep = n;

        if (n === 0) {
            introEl.classList.remove('d-none');
            questionEl.classList.add('d-none');
            progressEl.classList.add('d-none');
            return;
        }

        introEl.classList.add('d-none');
        questionEl.classList.remove('d-none');
        progressEl.classList.remove('d-none');

        // #2 預估時間：只有 step 1 顯示
        if (timeHintEl) {
            timeHintEl.style.display = (n === 1) ? 'block' : 'none';
        }

        // Progress bar: based on QUIZ_STEPS (1-10)
        const displayStep = Math.min(n, QUIZ_STEPS);
        const pct = Math.round((displayStep / QUIZ_STEPS) * 100);
        barEl.style.width = pct + '%';
        barEl.setAttribute('aria-valuenow', pct);
        stepNumEl.textContent = n <= QUIZ_STEPS ? n : QUIZ_STEPS;

        stepsEls.forEach(el => {
            el.classList.toggle('d-none', parseInt(el.dataset.step) !== n);
        });

        // Button visibility
        // prev: hide on step 1, on Q11 show "back to Q10"
        prevBtn.classList.toggle('d-none', n <= 1);

        if (n <= QUIZ_STEPS - 1) {
            // Q1-Q9: show Next, hide Result/Skip
            nextBtn.classList.remove('d-none');
            resultBtn.classList.add('d-none');
            if (skipBtn) skipBtn.classList.add('d-none');
        } else if (n === QUIZ_STEPS) {
            // Q10: hide Next, show Result (will advance to Q11)
            nextBtn.classList.add('d-none');
            resultBtn.classList.remove('d-none');
            resultBtn.textContent = resultBtn.dataset.nextLabel || resultBtn.textContent;
            if (skipBtn) skipBtn.classList.add('d-none');
        } else {
            // Q11: hide Next, show Skip + final Result
            nextBtn.classList.add('d-none');
            resultBtn.classList.remove('d-none');
            // i18n：final CTA 依路徑分流（延用本檔必填提示的偵測慣例），EN 頁不得殘留中文
            resultBtn.textContent = window.location.pathname.indexOf('/en/') === 0
                ? 'View my assessment results →'
                : '查看我的評估結果 →';
            if (skipBtn) skipBtn.classList.remove('d-none');
        }
    }

    // #8 步驟到題目名稱的對應（step → qname）
    function getQName(step) {
        const container = document.querySelector('.q-step[data-step="' + step + '"]');
        if (!container) return 'q' + step;
        return container.dataset.qname || ('q' + step);
    }

    function syncCardSelection(step) {
        const container = document.querySelector('.q-step[data-step="' + step + '"]');
        if (!container) return;

        // Radio cards
        container.querySelectorAll('input[type="radio"]').forEach(input => {
            const label = container.querySelector('label[for="' + input.id + '"]');
            if (label) label.classList.toggle('is-selected', input.checked);
        });

        // Checkbox cards
        container.querySelectorAll('input[type="checkbox"]').forEach(input => {
            const label = container.querySelector('label[for="' + input.id + '"]');
            if (label) label.classList.toggle('is-selected', input.checked);
        });
    }

    function collectAnswer(step) {
        const container = document.querySelector('.q-step[data-step="' + step + '"]');
        if (!container) return null;
        const radio = container.querySelector('input[type="radio"]:checked');
        if (radio) return radio.value;
        const checks = container.querySelectorAll('input[type="checkbox"]:checked');
        if (checks.length) return Array.from(checks).map(c => c.value);
        const range = container.querySelector('input[type="range"]');
        if (range) return range.value;
        return null;
    }

    function saveCurrentAnswer() {
        if (currentStep < 1 || currentStep > QUIZ_STEPS) return;
        const val = collectAnswer(currentStep);
        if (val !== null) {
            answers[getQName(currentStep)] = val;
            trackEvent('assessment_step', { step: currentStep, question: getQName(currentStep) });
        }
        updateMatchCount();
    }

    function updateMatchCount() {
        var count = 0;

        // 產業 → +2
        if (answers.q1) count += 2;
        // 員工 ≤200 人（value 1-4）→ +3；200+ → +1
        if (answers.q2 && parseInt(answers.q2) <= 4) count += 3;
        else if (answers.q2) count += 1;
        // 年數 ≥1 年（value >=2）→ +1
        if (answers.q3 && parseInt(answers.q3) >= 2) count += 1;
        // 營業額 3000 萬以上（value >=3）→ +1
        if (answers.q4 && parseInt(answers.q4) >= 3) count += 1;
        // 數位化程度低（value <=3）→ +1
        if (answers.q5 && parseInt(answers.q5) <= 3) count += 1;
        // 每個痛點 → +1
        if (answers.q6) {
            var pains = Array.isArray(answers.q6) ? answers.q6 : [answers.q6];
            count += pains.length;
        }
        // AI 了解 → +1
        if (answers.q7) count += 1;
        // 預算 → +1
        if (answers.q8) count += 1;

        count = Math.min(count, 15);

        var el = document.getElementById('match-count');
        var feedback = document.getElementById('match-feedback');
        if (el && feedback) {
            el.textContent = count;
            feedback.classList.toggle('d-none', count === 0);
            var badge = feedback.querySelector('.badge');
            badge.className = 'badge px-3 py-2';
            badge.style.fontSize = '0.9rem';
            if (count >= 6) badge.classList.add('bg-success', 'text-white');
            else if (count >= 3) badge.classList.add('bg-warning', 'text-dark');
            else badge.classList.add('bg-secondary', 'text-white');
        }
    }

    function isAnswered(step) {
        if (step > QUIZ_STEPS) return true; // Q11 always ok
        const container = document.querySelector('.q-step[data-step="' + step + '"]');
        if (!container) return false;
        if (container.querySelector('input[type="radio"]:checked')) return true;
        if (container.querySelectorAll('input[type="checkbox"]:checked').length) return true;
        if (container.querySelector('input[type="range"]')) return true;
        return false;
    }

    // 導航守門：未答此題不得前進（isAnswered 原為 dead code，未接到任何按鈕）
    function requireAnswer(step) {
        var container = document.querySelector('.q-step[data-step="' + step + '"]');
        if (isAnswered(step)) {
            if (container) {
                var ok = container.querySelector('.assess-required-hint');
                if (ok) ok.style.display = 'none';
            }
            return true;
        }
        if (container) {
            var hint = container.querySelector('.assess-required-hint');
            if (!hint) {
                hint = document.createElement('p');
                hint.className = 'assess-required-hint text-warning small mt-3 mb-0';
                hint.setAttribute('role', 'alert');
                hint.textContent = window.location.pathname.indexOf('/en/') === 0
                    ? 'Please answer this question before continuing.'
                    : '請先回答此題再繼續。';
                container.appendChild(hint);
            }
            hint.style.display = 'block';
        }
        return false;
    }

    // Radio: auto-advance on select
    document.querySelectorAll('.q-step input[type="radio"]').forEach(input => {
        input.addEventListener('change', function () {
            const step = parseInt(this.closest('.q-step').dataset.step);
            syncCardSelection(step);
            saveCurrentAnswer();
            if (autoAdvanceTimer !== null) clearTimeout(autoAdvanceTimer);
            if (step < QUIZ_STEPS) {
                autoAdvanceTimer = setTimeout(() => showStep(step + 1), 200);
            } else if (step === QUIZ_STEPS) {
                // Q10 done: go to Q11
                autoAdvanceTimer = setTimeout(() => showStep(QUIZ_STEPS + 1), 200);
            }
        });
    });

    // Checkbox: sync card
    document.querySelectorAll('.q-step input[type="checkbox"]').forEach(input => {
        input.addEventListener('change', function () {
            const step = parseInt(this.closest('.q-step').dataset.step);
            syncCardSelection(step);
            // 一旦勾選即清除「請先回答」提示
            var hint = this.closest('.q-step').querySelector('.assess-required-hint');
            if (hint && this.closest('.q-step').querySelector('input[type="checkbox"]:checked')) hint.style.display = 'none';
        });
    });

    // Range: update labels
    document.querySelectorAll('input[type="range"]').forEach(range => {
        const labels = range.closest('.q-step').querySelectorAll('.range-label');
        range.addEventListener('input', function () {
            labels.forEach(lbl => {
                lbl.classList.toggle('fw-bold', lbl.dataset.val === range.value);
                lbl.classList.toggle('text-warning', lbl.dataset.val === range.value);
            });
        });
    });

    // Navigation
    if (startBtn) startBtn.addEventListener('click', () => {
        trackEvent('assessment_start');
        showStep(1);
        window.scrollTo({ top: 0, behavior: 'instant' });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => {
        saveCurrentAnswer();
        showStep(currentStep - 1);
    });

    if (nextBtn) nextBtn.addEventListener('click', () => {
        if (!requireAnswer(currentStep)) return;
        saveCurrentAnswer();
        showStep(currentStep + 1);
    });

    // Q10 result btn: go to Q11; Q11 result btn: collect lead and redirect
    if (resultBtn) {
        resultBtn.addEventListener('click', function () {
            if (currentStep === QUIZ_STEPS) {
                if (!requireAnswer(currentStep)) return;
                saveCurrentAnswer();
                showStep(QUIZ_STEPS + 1);
            } else {
                // Q11: collect lead and redirect
                collectLeadAndRedirect();
            }
        });
    }

    // Skip button (Q11): redirect without lead
    if (skipBtn) {
        skipBtn.addEventListener('click', function () {
            trackEvent('assessment_lead_skipped');
            collectLeadAndRedirect();
        });
    }

    let leadSubmissionStarted = false;
    let leadRequestPending = false;
    let leadSubmissionGeneration = 0;
    window.addEventListener('pageshow', function (event) {
        if (!event.persisted) return;
        // Invalidate old callbacks, but never reopen while a create is outstanding.
        leadSubmissionGeneration++;
        if (!leadRequestPending) leadSubmissionStarted = false;
        submissionFeedback(leadRequestPending
            ? (window.location.pathname.indexOf('/en/') === 0
                ? 'An earlier request is still finishing. Please wait, then try again.'
                : '先前的請求仍在處理中，請稍候再試一次。')
            : '');
    });
    function submissionFeedback(message) {
        const container = document.querySelector('.q-step[data-step="11"]');
        let error = container.querySelector('.assess-submit-error');
        if (!error && message) {
            error = document.createElement('p');
            error.className = 'assess-submit-error text-warning small mt-3 mb-0';
            error.setAttribute('role', 'alert');
            container.appendChild(error);
        }
        if (error) {
            error.textContent = message;
            error.style.display = message ? 'block' : 'none';
        }
    }
    function storagePreparationFailed() {
        // No request has started; a later click may safely retry preparation.
        leadSubmissionStarted = false;
        submissionFeedback(window.location.pathname.indexOf('/en/') === 0
            ? 'Unable to save this assessment in browser storage. No request was sent. Please enable storage and try again.'
            : '無法在瀏覽器儲存此評估，尚未送出請求。請啟用儲存功能後再試一次。');
    }
    function collectLeadAndRedirect() {
        // Final/skip share one submission until navigation; no older callback may rebind it.
        if (leadSubmissionStarted) return;
        leadSubmissionStarted = true;
        submissionFeedback('');
        try {
            sessionStorage.removeItem('aiSubsidyLeadId');
        } catch (_) {
            storagePreparationFailed();
            return;
        }
        saveCurrentAnswer();
        const lead = {
            name:    (document.getElementById('lead-name')    || {}).value || '',
            company: (document.getElementById('lead-company') || {}).value || '',
            contact: (document.getElementById('lead-contact') || {}).value || '',
        };

        const result = buildResult();
        result.lead = lead;

        // #6 GA events
        trackEvent('assessment_complete', { score: result.score });
        const hasEmail = lead.contact && lead.contact.includes('@');
        if (lead.contact) {
            trackEvent('assessment_lead_captured', { has_email: hasEmail });
        }

        let resultJSON;
        try {
            resultJSON = JSON.stringify(result);
            sessionStorage.setItem('aiSubsidyResult', resultJSON);
        } catch (_) {
            storagePreparationFailed();
            return;
        }

        // POST 到後端儲存（fire-and-forget，不等 response 直接跳轉）
        const payload = {
            name:    lead.name,
            company: lead.company,
            contact: lead.contact,
            score:   result.score,
            success: result.success,
            topPlan: result.plans && result.plans[0] ? result.plans[0].id : '',
            answers: result.answers,
        };

        const basePath = document.body.dataset.basepath || '';

        const generation = leadSubmissionGeneration;
        let boundLeadId = null;
        function submissionIsCurrent() {
            try {
                return generation === leadSubmissionGeneration &&
                    sessionStorage.getItem('aiSubsidyResult') === resultJSON &&
                    sessionStorage.getItem('aiSubsidyLeadId') === boundLeadId;
            } catch (_) {
                return false;
            }
        }
        leadRequestPending = true;
        // #227: API routes are locale-neutral; basePath is only for page navigation below.
        fetch('/api/ai-subsidy/lead', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(payload),
        }).then(function (r) {
            return r.json();
        }).then(function (data) {
            if (!submissionIsCurrent()) return;
            if (data && data.ok === true &&
                (typeof data.id === 'number' || typeof data.id === 'string') &&
                /^[1-9]\d*$/.test(String(data.id)) && Number.isSafeInteger(Number(data.id))) {
                sessionStorage.setItem('aiSubsidyLeadId', data.id);
                boundLeadId = String(data.id);
            }
        }).catch(function () {}).finally(function () {
            leadRequestPending = false;
            if (!submissionIsCurrent()) {
                leadSubmissionStarted = false;
                submissionFeedback(window.location.pathname.indexOf('/en/') === 0
                    ? 'The earlier request has finished; its result is not attached to this assessment. Please try again.'
                    : '先前的請求已結束，其結果未連結至此評估。請再試一次。');
                return;
            }
            window.location.href = basePath + '/ai-subsidy/result';
        });
    }

    function buildResult() {
        let score = 0;
        const result = { answers: answers, plans: [], aiSolutions: [], score: 0, success: '' };

        const industry  = answers.q1 || '7';
        const size      = answers.q2 || '1';
        const years     = answers.q3 || '1';
        const revenue   = answers.q4 || '1';
        const digital   = parseInt(answers.q5 || '1');
        const pains     = Array.isArray(answers.q6) ? answers.q6 : [];
        const aiKnow    = parseInt(answers.q7 || '1');
        const budget    = answers.q8 || '1';
        const timeline  = answers.q9 || '4';
        const prevGrant = answers.q10 || '3';

        const yearScore   = { '1': 5,  '2': 15, '3': 25, '4': 20 };
        const revScore    = { '1': 5,  '2': 15, '3': 25, '4': 30, '5': 20 };
        const budgetScore = { '1': 5,  '2': 10, '3': 15, '4': 15, '5': 12 };
        const timeScore   = { '1': 10, '2': 8,  '3': 5,  '4': 2  };

        score += (yearScore[years] || 10);
        score += (revScore[revenue] || 10);
        score += digital * 3;
        score += Math.min(pains.length * 5, 20);
        score += (budgetScore[budget] || 5);
        score += (timeScore[timeline] || 2);
        if (prevGrant === '1') score += 10;
        else if (prevGrant === '2') score += 5;
        score = Math.min(score, 100);
        result.score = score;

        const plans = [];

        if (years !== '1' && pains.length >= 1 && ['1','2','3'].includes(size)) {
            let fit = 70;
            if (years === '3' || years === '4') fit += 10;
            if (pains.length >= 3) fit += 10;
            if (prevGrant === '1') fit += 10;
            plans.push({ id: 'sbir1', fit: Math.min(fit, 100) });
        }

        if (['3','4'].includes(years) && ['3','4','5'].includes(revenue) && digital >= 3) {
            let fit = 60;
            if (revenue === '4' || revenue === '5') fit += 15;
            if (digital >= 4) fit += 10;
            if (prevGrant === '1') fit += 15;
            plans.push({ id: 'sbir2', fit: Math.min(fit, 100) });
        }

        if (industry === '2') {
            let fit = 75;
            if (years !== '1') fit += 10;
            if (pains.length >= 2) fit += 10;
            plans.push({ id: 'siir', fit: Math.min(fit, 100) });
        }

        if (['4','5'].includes(size) && ['4','5'].includes(revenue)) {
            let fit = 65;
            if (digital >= 4) fit += 15;
            if (aiKnow >= 3) fit += 10;
            plans.push({ id: 'aileap', fit: Math.min(fit, 100) });
        }

        // SMEDT: <=30 employees = size 1 or 2 (1-5, 6-20), or size 3 (21-50, border)
        if (['1','2'].includes(size) && digital <= 3) {
            let fit = 70;
            if (size === '1') fit += 15;
            if (digital <= 2) fit += 10;
            plans.push({ id: 'smedt', fit: Math.min(fit, 100) });
        }

        if ((industry === '2' || industry === '3') && ['1','2'].includes(size)) {
            let fit = 75;
            if (digital <= 3) fit += 10;
            if (pains.length >= 2) fit += 10;
            plans.push({ id: 'svcai', fit: Math.min(fit, 100) });
        }

        if (industry === '4' && ['3','4','5'].includes(revenue) && digital >= 3) {
            let fit = 65;
            if (['3','4'].includes(years)) fit += 10;
            if (prevGrant === '1') fit += 15;
            plans.push({ id: 'sbir_cross', fit: Math.min(fit, 100) });
        }

        if (industry === '4' && ['3','4','5'].includes(size) && digital >= 3) {
            let fit = 60;
            if (['4','5'].includes(revenue)) fit += 15;
            if (aiKnow >= 3) fit += 10;
            plans.push({ id: 'digital_ai', fit: Math.min(fit, 100) });
        }

        if (industry === '1' && ['3','4'].includes(years)) {
            let fit = 70;
            if (digital < 3) fit += 10;
            if (['3','4','5'].includes(size)) fit += 10;
            plans.push({ id: 'citd', fit: Math.min(fit, 100) });
        }

        if (['4','5'].includes(size) && ['4','5'].includes(revenue) && digital >= 4) {
            let fit = 55;
            if (aiKnow >= 4) fit += 15;
            plans.push({ id: 'ndc_ai', fit: Math.min(fit, 100) });
        }

        plans.sort((a, b) => b.fit - a.fit);
        result.plans = plans.slice(0, 4);
        if (result.plans.length === 0) result.plans.push({ id: 'smedt', fit: 50 });

        const aiSolutions = [];
        if (pains.includes('1')) aiSolutions.push('cs');
        if (pains.includes('2') || pains.includes('4')) aiSolutions.push('hr');
        if (pains.includes('3')) aiSolutions.push('qc');
        if (pains.includes('5')) aiSolutions.push('mkt');
        if (industry === '1' || industry === '3') aiSolutions.push('inv');
        if (['3','4','5'].includes(revenue)) aiSolutions.push('fin');
        if (aiSolutions.length === 0) aiSolutions.push('hr', 'cs');
        result.aiSolutions = [...new Set(aiSolutions)].slice(0, 4);

        if (score >= 70) result.success = 'high';
        else if (score >= 45) result.success = 'mid';
        else result.success = 'low';

        return result;
    }

    showStep(0);
})();
