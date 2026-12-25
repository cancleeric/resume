/**
 * Checkout Page — PayPal Smart Payment Buttons
 *
 * 依賴：
 *   - checkoutPlans / checkoutAddons（由 PHP View 注入 <script> 全域變數）
 *   - PayPal JS SDK（<script src="paypal.com/sdk/js...">）
 */
(function () {
    'use strict';

    // ── 從 URL 參數讀取方案與加值 ─────────────────
    var params  = new URLSearchParams(window.location.search);
    var planKey = params.get('plan') || 'remote';
    var addonKeys = (params.get('addons') || '').split(',').filter(Boolean);

    var plan = checkoutPlans[planKey];
    if (!plan) {
        // 方案無效（手動竄改 URL / 連到已下架方案）→ 靜默導回定價頁重新選擇，
        // 不彈 native alert（突兀且英文寫死）。導向尊重語系 basePath。
        var basePath = window.location.pathname.startsWith('/en/') ? '/en' : '';
        window.location.href = basePath + '/install/pricing';
        return;
    }

    // ── 計算金額 ──────────────────────────────────
    var totalUsd = plan.usd;
    var totalTwd = plan.twd;
    var addonItems = [];

    addonKeys.forEach(function (key) {
        var addon = checkoutAddons[key];
        if (addon) {
            totalUsd += addon.usd;
            totalTwd += addon.twd;
            addonItems.push(addon);
        }
    });

    // ── 更新訂單摘要 UI ──────────────────────────
    document.getElementById('summary-plan').textContent = plan.name;
    document.getElementById('summary-total-usd').textContent = '$' + totalUsd.toFixed(2);
    document.getElementById('summary-total-twd').textContent = 'NT$' + totalTwd.toLocaleString();

    if (addonItems.length > 0) {
        document.getElementById('summary-addons-section').classList.remove('d-none');
        var list = document.getElementById('summary-addons-list');
        addonItems.forEach(function (a) {
            var li = document.createElement('li');
            li.className = 'small';
            li.innerHTML = '<i class="bi bi-plus-circle me-1 text-success"></i>' + a.name + ' <span class="opacity-75">(+$' + a.usd + ')</span>';
            list.appendChild(li);
        });
    }

    // ── 表單驗證 ──────────────────────────────────
    function validateForm() {
        var form = document.getElementById('checkout-form');
        var name  = document.getElementById('customer-name').value.trim();
        var email = document.getElementById('customer-email').value.trim();
        var phone = document.getElementById('customer-phone').value.trim();

        form.classList.add('was-validated');

        if (!name || !email || !phone) return false;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;
        return true;
    }

    function getCustomerData() {
        return {
            name:     document.getElementById('customer-name').value.trim(),
            email:    document.getElementById('customer-email').value.trim(),
            phone:    document.getElementById('customer-phone').value.trim(),
            os:       document.getElementById('customer-os').value.trim(),
            platform: document.getElementById('customer-platform').value.trim(),
            note:     document.getElementById('customer-note').value.trim(),
        };
    }

    // ── PayPal Buttons ───────────────────────────
    function initPayPal() {
        if (typeof paypal === 'undefined') {
            document.getElementById('paypal-button-container').innerHTML =
                '<div class="alert alert-warning">PayPal SDK failed to load. Please refresh the page.</div>';
            return;
        }

        paypal.Buttons({
            style: {
                layout: 'vertical',
                color:  'gold',
                shape:  'rect',
                label:  'paypal',
            },

            // 1. 建立訂單
            createOrder: function () {
                if (!validateForm()) {
                    return Promise.reject(new Error('form_invalid'));
                }

                document.getElementById('payment-error').classList.add('d-none');

                return fetch('/api/paypal/create-order', {
                    method:  'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        plan:     planKey,
                        addons:   addonKeys,
                        customer: getCustomerData(),
                    }),
                })
                .then(function (res) { return res.json(); })
                .then(function (data) {
                    if (data.error) throw new Error(data.error);
                    return data.id;
                });
            },

            // 2. 付款核准後擷取
            onApprove: function (data) {
                var container  = document.getElementById('paypal-button-container');
                var processing = document.getElementById('payment-processing');
                container.classList.add('d-none');
                processing.classList.remove('d-none');

                return fetch('/api/paypal/capture-order', {
                    method:  'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ order_id: data.orderID }),
                })
                .then(function (res) { return res.json(); })
                .then(function (result) {
                    if (result.status === 'COMPLETED') {
                        // 存到 sessionStorage 供完成頁讀取
                        sessionStorage.setItem('completed_order', JSON.stringify({
                            order_id:  data.orderID,
                            plan_name: plan.name,
                            total_usd: totalUsd.toFixed(2),
                            total_twd: totalTwd,
                        }));
                        // 導向完成頁
                        var basePath = window.location.pathname.startsWith('/en/') ? '/en' : '';
                        window.location.href = basePath + '/install/order-complete';
                    } else {
                        throw new Error('Payment not completed');
                    }
                })
                .catch(function (err) {
                    processing.classList.add('d-none');
                    container.classList.remove('d-none');
                    showError(err.message || 'Payment failed');
                });
            },

            onError: function (err) {
                if (err && err.message === 'form_invalid') return;
                showError(err.message || 'PayPal error');
            },

            onCancel: function () {
                // 使用者取消，不做什麼
            },
        }).render('#paypal-button-container');
    }

    function showError(msg) {
        var el = document.getElementById('payment-error');
        el.textContent = msg;
        el.classList.remove('d-none');
    }

    // ── 初始化 ───────────────────────────────────
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPayPal);
    } else {
        initPayPal();
    }
})();
