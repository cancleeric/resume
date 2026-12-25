/**
 * hs-nav.js — 颶風軟體官網共用 Navbar JS
 * 版本：v1.1.0 (i18n-r3a-patch)
 *
 * 用法：
 *   <div id="site-navbar" data-active="home"></div>
 *   <script src="/js/hs-nav.js"></script>
 *
 * active key 對應：
 *   home / abacus / about / ai-cad / ai-subsidy / anemone / conch /
 *   dagongzai / gyre / lobsterfarm / localids / manta / nautilus /
 *   pipeline / products / squid / tianji / install / case-studies
 *
 * 語言偵測：讀 <html lang="...">，en 時走 EN 文字，否則走 zh-TW
 */
(function(){
  var LOGO_SVG = '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-label="HurricaneSoft logo" role="img"><g transform="translate(20 20) rotate(-18)" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><ellipse cx="0" cy="-3.5" rx="14" ry="5"/><ellipse cx="0" cy="3.5" rx="14" ry="5"/></g></svg>';

  var isEn = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;

  var MENU_ZH = [
    { type:'link', key:'home', label:'首頁', href:'/' },
    { type:'menu', key:'services', label:'企業服務', items:[
      { label:'服務總覽',       desc:'軟體、AI 與營運流程整合', href:'/services', key:'services' },
      { label:'軟體／AI 開發',  desc:'需求釐清與分段交付', href:'/services/software-ai-development', key:'service-software' },
      { label:'行銷與獲客',     desc:'自動化行銷與名單流程', href:'/services/automated-growth-marketing', key:'service-growth' },
      { label:'AI 影音製作',    desc:'方案規劃中', href:'/services/ai-video-production', key:'service-video' },
      { label:'企業平台整合',   desc:'方案規劃中', href:'/platform', key:'platform' },
      { label:'價格與範圍',     desc:'公開基線，依範圍報價', href:'/pricing', key:'pricing' },
      { label:'案例',           desc:'成果與限制', href:'/cases', key:'cases' },
      { label:'專案健檢初談',   desc:'先釐清現況與下一步', href:'/project-assessment', key:'project-assessment' },
    ]},
    { type:'menu', key:'dev', label:'開發自動化', items:[
      { label:'Squid',         desc:'工單 → Branch → PR 全自動', href:'/squid',     key:'squid'    },
      { label:'開發流水線',     desc:'需求到交付的自動化流程',     href:'/pipeline',  key:'pipeline' },
      { label:'颶風眼 Eye',    desc:'代碼影響範圍分析 CLI',       href:'/eye',       key:'eye'      },
    ]},
    { type:'menu', key:'biz', label:'企業自動化', items:[
      { label:'LobsterFarm',    desc:'AI Agent 任務平台',        href:'/lobsterfarm', key:'lobsterfarm' },
      { label:'數位員工安裝',   desc:'OpenClaw 安裝服務',         href:'/install',     key:'install'     },
      { label:'Anemone AI 客服', desc:'全管道客服自動化',         href:'/anemone',     key:'anemone'     },
      { label:'Manta',          desc:'節點式 AI 工作流平台',      href:'/manta',       key:'manta'       },
      { label:'Gyre',           desc:'多平台社群同步',            href:'/gyre',        key:'gyre'        },
    ]},
    { type:'menu', key:'security', label:'安全認證', items:[
      { label:'Nautilus',      desc:'企業級身份認證 · 雲端',     href:'/nautilus',   key:'nautilus'    },
      { label:'LocalIDS',      desc:'企業級身份認證 · 地端',     href:'/localids',   key:'localids'    },
      { label:'Aegis 聖盾',    desc:'自主 AI 資安代理',         href:'/aegis',      key:'aegis'       },
    ]},
    { type:'menu', key:'own', label:'自有產品', items:[
      { label:'墨斗 AICAD',     desc:'P&ID 自動轉 DXF',          href:'/ai-cad',    key:'aicad'       },
      { label:'海螺 Conch',     desc:'訂位 · 收銀 · 會員',        href:'/conch',     key:'conch'       },
      { label:'算盤 Abacus',    desc:'雲端帳務管理',              href:'/abacus',    key:'abacus'      },
      { label:'天機閣',        desc:'AI 命理諮詢',              href:'/tianji',     key:'tianji'      },
      { label:'打工仔',        desc:'雙向配對接案平台',         href:'/dagongzai',  key:'dagongzai'   },
      { label:'全部產品',      desc:'查看所有產品總覽',         href:'/products',   key:'products'    },
    ]},
    { type:'link', key:'about', label:'關於我們', href:'/about' },
  ];

  var MENU_EN = [
    { type:'link', key:'home', label:'Home', href:'/en/' },
    { type:'menu', key:'dev', label:'Dev Automation', items:[
      { label:'Squid',         desc:'Ticket → Branch → PR, automated', href:'/en/squid',     key:'squid'    },
      { label:'Dev Pipeline',  desc:'Requirements-to-delivery flow',   href:'/en/pipeline',  key:'pipeline' },
      { label:'Eye CLI',       desc:'Code blast-radius analysis CLI',  href:'/en/eye',       key:'eye'      },
    ]},
    { type:'menu', key:'biz', label:'Business Automation', items:[
      { label:'LobsterFarm',   desc:'AI Agent task platform',        href:'/en/lobsterfarm',key:'lobsterfarm' },
      { label:'Install Service', desc:'OpenClaw Setup',              href:'/en/install',    key:'install'     },
      { label:'Anemone AI Chat', desc:'Omnichannel CS automation',   href:'/en/anemone',    key:'anemone'     },
      { label:'Manta',         desc:'Node-based AI workflow platform', href:'/en/manta',    key:'manta'       },
      { label:'Gyre',          desc:'Multi-Platform Social Sync',    href:'/en/gyre',       key:'gyre'        },
    ]},
    { type:'menu', key:'security', label:'Identity & Security', items:[
      { label:'Nautilus',      desc:'Enterprise IAM · Cloud',        href:'/en/nautilus',   key:'nautilus'    },
      { label:'LocalIDS',      desc:'Enterprise IAM · On-Prem',      href:'/en/localids',   key:'localids'    },
      { label:'Aegis',         desc:'Autonomous Security Agent',     href:'/en/aegis',      key:'aegis'       },
    ]},
    { type:'menu', key:'own', label:'Our Products', items:[
      { label:'AICAD',         desc:'P&ID to DXF',                   href:'/en/ai-cad',     key:'aicad'       },
      { label:'Conch',         desc:'Reservation · POS · Members',   href:'/en/conch',      key:'conch'       },
      { label:'Abacus',        desc:'Cloud Accounting',              href:'/en/abacus',     key:'abacus'      },
      { label:'TianJi',        desc:'AI Divination',                 href:'/en/tianji',     key:'tianji'      },
      { label:'Dagongzai',     desc:'Freelance Matching Platform',   href:'/en/dagongzai',  key:'dagongzai'   },
      { label:'All Products',  desc:'Browse the full catalog',       href:'/en/products',   key:'products'    },
    ]},
    { type:'link', key:'about', label:'About', href:'/en/about' },
  ];

  var ANNOUNCE_ZH = {
    text: '軟體工廠 · 開發與企業流程自動化 · Squid／Pipeline／OpenClaw 即日可用',
    cta:  '免費諮詢 →',
    href: '/about#contact',
  };

  var ANNOUNCE_EN = {
    text: 'Software factory · Dev &amp; business-process automation · Squid / Pipeline / OpenClaw, ready to use',
    cta:  'Free Consultation →',
    href: '/en/about#contact',
  };

  var CONTACT_ZH = { label: '聯絡我們', href: '/about#contact' };
  var CONTACT_EN = { label: 'Contact',   href: '/en/about#contact' };

  var MENU    = isEn ? MENU_EN    : MENU_ZH;
  var ANNOUNCE = isEn ? ANNOUNCE_EN : ANNOUNCE_ZH;
  var CONTACT  = isEn ? CONTACT_EN  : CONTACT_ZH;

  function isActive(key, activeKey) {
    return activeKey && key === activeKey;
  }
  function isMenuActive(menu, activeKey) {
    if (!activeKey) return false;
    if (menu.key === activeKey) return true;
    return menu.items.some(function(i){ return i.key === activeKey; });
  }
  var viewportQuery = null;
  var viewportSheet = null;
  var viewportBurger = null;
  function closeForDesktop() {
    if (!viewportSheet || !viewportBurger) return;
    if (viewportQuery.matches || !viewportSheet.classList.contains('is-open')) return;
    viewportSheet.classList.remove('is-open');
    viewportBurger.classList.remove('is-open');
    viewportBurger.setAttribute('aria-expanded', 'false');
    viewportSheet.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('hs-sheet-open');
    if (viewportBurger.contains(document.activeElement) || viewportSheet.contains(document.activeElement)) {
      var brand = document.querySelector('#site-navbar .hs-brand');
      if (brand) brand.focus();
    }
  }
  function ensureViewportQuery() {
    if (!viewportQuery) {
      viewportQuery = window.matchMedia('(max-width: 920px)');
      viewportQuery.addEventListener('change', closeForDesktop);
    }
    return viewportQuery;
  }

  function renderNavbar(activeKey) {
    var host = document.getElementById('site-navbar');
    if (!host) return;
    if (!activeKey) activeKey = host.dataset.active || document.documentElement.dataset.page || '';

    var desktop = MENU.map(function(node){
      if (node.type === 'link') {
        return '<div class="hs-nav-item' + (isActive(node.key, activeKey) ? ' is-active' : '') + '">' +
          '<a class="hs-nav-link" href="' + node.href + '">' + node.label + '</a>' +
          '</div>';
      }
      var items = node.items.map(function(c){
        return '<a class="hs-drop-item' + (isActive(c.key, activeKey) ? ' is-active' : '') + '" href="' + c.href + '">' +
          '<span class="lbl">' + c.label + '</span>' +
          (c.desc ? '<span class="desc">' + c.desc + '</span>' : '') +
          '</a>';
      }).join('');
      return '<div class="hs-nav-item' + (isMenuActive(node, activeKey) ? ' is-active' : '') + '">' +
        '<button class="hs-nav-link" type="button" aria-haspopup="true" aria-expanded="false">' +
          node.label + '<span class="chev"></span>' +
        '</button>' +
        '<div class="hs-dropdown" role="menu">' + items + '</div>' +
        '</div>';
    }).join('');

    var sheet = MENU.map(function(node){
      if (node.type === 'link') {
        return '<div class="hs-sheet-group">' +
          '<a class="hs-sheet-link' + (isActive(node.key, activeKey) ? ' is-active' : '') + '" href="' + node.href + '">' + node.label + '</a>' +
          '</div>';
      }
      var items = node.items.map(function(c){
        return '<a class="hs-sheet-child' + (isActive(c.key, activeKey) ? ' is-active' : '') + '" href="' + c.href + '">' +
          '<span class="lbl">' + c.label + '</span>' +
          (c.desc ? '<span class="desc">' + c.desc + '</span>' : '') +
          '</a>';
      }).join('');
      return '<div class="hs-sheet-group' + (isMenuActive(node, activeKey) ? ' is-open' : '') + '">' +
        '<button class="hs-sheet-link' + (isMenuActive(node, activeKey) ? ' is-active' : '') + '" type="button">' +
          node.label + '<span class="chev"></span>' +
        '</button>' +
        '<div class="hs-sheet-children">' + items + '</div>' +
        '</div>';
    }).join('');

    var brandLabel = isEn
      ? '<span>HurricaneSoft<small>HURRICANESOFT</small></span>'
      : '<span>颶風軟體<small>HURRICANESOFT</small></span>';

    host.innerHTML =
      '<div class="hs-announce">' +
        '<span class="dot"></span>' +
        ANNOUNCE.text +
        '<a href="' + ANNOUNCE.href + '">' + ANNOUNCE.cta + '</a>' +
      '</div>' +
      '<nav class="hs-nav" aria-label="' + (isEn ? 'Main menu' : '主選單') + '">' +
        '<div class="hs-nav-inner">' +
          '<a class="hs-brand" href="' + (isEn ? '/en/' : '/') + '">' +
            '<span class="hs-brand-mark">' + LOGO_SVG + '</span>' +
            brandLabel +
          '</a>' +
          '<div class="hs-nav-links">' + desktop + '</div>' +
          '<div class="hs-nav-ctrl">' +
            '<button id="hs-theme-toggle" class="hs-theme-btn" aria-label="' + (isEn ? 'Toggle theme' : '切換主題') + '" title="' + (isEn ? 'Light / Dark' : '日/夜模式') + '">' +
              '<svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>' +
              '<svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>' +
            '</button>' +
            '<a href="' + CONTACT.href + '" class="hs-cta">' + CONTACT.label + '</a>' +
            '<button class="hs-burger" type="button" aria-label="' + (isEn ? 'Open menu' : '開啟選單') + '" aria-expanded="false"><span></span></button>' +
          '</div>' +
        '</div>' +
      '</nav>' +
      '<div class="hs-sheet" id="hs-sheet" aria-hidden="true">' +
        sheet +
        '<div class="hs-sheet-bottom">' +
          '<a href="' + CONTACT.href + '" class="hs-cta">' + CONTACT.label + '</a>' +
        '</div>' +
      '</div>';

    wireNavbar(host);
  }

  function wireNavbar(host) {
    var burger = host.querySelector('.hs-burger');
    var sheet  = host.querySelector('.hs-sheet');
    if (burger && sheet) {
      function setOpen(open) {
        sheet.classList.toggle('is-open', open);
        burger.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        sheet.setAttribute('aria-hidden', open ? 'false' : 'true');
        document.body.classList.toggle('hs-sheet-open', open);
      }
      setOpen(false);
      burger.addEventListener('click', function(){
        setOpen(!sheet.classList.contains('is-open'));
      });
      function closeOnEscape(e) {
        if (e.key !== 'Escape' || !sheet.classList.contains('is-open')) return;
        e.preventDefault();
        setOpen(false);
        burger.focus();
      }
      burger.addEventListener('keydown', closeOnEscape);
      viewportSheet = sheet;
      viewportBurger = burger;
      ensureViewportQuery();
      sheet.addEventListener('keydown', closeOnEscape);
      sheet.querySelectorAll('.hs-sheet-group').forEach(function(g){
        var trigger = g.querySelector('button.hs-sheet-link');
        if (!trigger) return;
        trigger.addEventListener('click', function(){ g.classList.toggle('is-open'); });
      });
    }
    host.querySelectorAll('.hs-nav-item button.hs-nav-link').forEach(function(btn){
      btn.addEventListener('click', function(e){ e.preventDefault(); });
    });
  }

  function boot() {
    var host = document.getElementById('site-navbar');
    if (!host) return;
    var activeKey = host.dataset.active || document.documentElement.dataset.page || '';
    renderNavbar(activeKey);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.HSNav = { renderNavbar: renderNavbar };
})();
