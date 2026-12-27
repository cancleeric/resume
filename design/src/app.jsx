// App orchestrator + Top nav + sticky TOC + bottom dock + mobile menu

function Nav({ onMenuOpen }) {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#hero" className="nav-logo">
          <svg className="mark" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-label={window.LANG === 'en' ? 'HurricaneSoft logo' : '颶風軟體 logo'} role="img">
            <g transform="translate(20 20) rotate(-18)" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <ellipse cx="0" cy="-3.5" rx="14" ry="5"/>
              <ellipse cx="0" cy="3.5" rx="14" ry="5"/>
            </g>
          </svg>
          <span className="logo-text" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            {window.LANG !== 'en' && <span style={{ fontFamily: 'var(--font-tc)', fontSize: 15, fontWeight: 600 }}>颶風軟體</span>}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-low)', letterSpacing: '0.12em' }}>HURRICANESOFT</span>
          </span>
        </a>
        <nav className="nav-links">
          <a href="../services/?v=toolbar-free-1" className="nav-link-text">{window.LANG === 'en' ? 'Business services' : '企業營運服務'}</a>
          <a href="#services" className="nav-link-text">{t('nav.services')}</a>
          <a href="#pricing" className="nav-link-text">{t('nav.pricing')}</a>
          <a href="#systems" className="nav-link-text">{t('nav.systems')}</a>
          <a href="index-cases.html" className="nav-link-text">{t('nav.timeline')}</a>
          <a href="#faq" className="nav-link-text">{t('nav.faq')}</a>
          <a href="../namecard.html" className="nav-link-text">{t('nav.namecard')}</a>
          <a href="https://www.hurricanesoft.com.tw/pipeline" target="_blank" rel="noopener" className="lf nav-link-text" style={{ color: 'var(--cyan)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            LF Pipeline <ArrowUpRight size={12}/>
          </a>
          <span className="design-controls">
            <button onClick={() => window.setDesignTheme(isLight ? 'dark' : 'light')} aria-label={window.LANG === 'en' ? 'Switch color theme' : '切換亮暗色'} title={window.LANG === 'en' ? 'Switch color theme' : '切換亮暗色'}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>
            </button>
            <button onClick={() => window.setDesignLang(window.LANG === 'en' ? 'zh' : 'en')} aria-label={window.LANG === 'en' ? 'Switch to Chinese' : '切換為英文'} title={window.LANG === 'en' ? '中文' : 'English'}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 6h14M5 18h14"/></svg>
            </button>
          </span>
          <a href="index-book.html" className="cta btn btn-primary btn-sm nav-cta" style={{ marginLeft: 4 }}>
            {t('nav.cta')}
          </a>
          <button className="nav-hamburger" onClick={onMenuOpen} aria-label={t('nav.hamburger')}>
            <span></span><span></span><span></span>
          </button>
        </nav>
      </div>
    </header>
  );
}

function MobileMenu({ open, onClose }) {
  const links = [
    { href: '../services/?v=toolbar-free-1', labelKey: null, en: 'BUSINESS SERVICES' },
    { href: '#services', labelKey: 'mobile.link.services', en: 'SERVICES' },
    { href: '#pricing', labelKey: 'mobile.link.pricing', en: 'PRICING' },
    { href: '#systems', labelKey: 'mobile.link.systems', en: 'SYSTEMS' },
    { href: 'index-cases.html', labelKey: 'mobile.link.timeline', en: 'CASES' },
    { href: '#tech', labelKey: 'mobile.link.tech', en: 'TECH' },
    { href: '#oss', labelKey: 'mobile.link.oss', en: 'OSS' },
    { href: '#faq', labelKey: 'mobile.link.faq', en: 'FAQ' },
    { href: '../namecard.html', labelKey: 'mobile.link.namecard', en: 'CARD' },
  ];
  return (
    <div className={`mobile-menu ${open ? 'open' : ''}`} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="mobile-menu-inner">
        <div className="mobile-menu-head">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.16em', color: 'var(--text-low)' }}>{t('mobile.menu.head')}</span>
          <button className="mobile-menu-close" onClick={onClose} aria-label={t('mobile.menu.close')}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
        <nav className="mobile-menu-list">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} onClick={onClose} style={{ animationDelay: `${i * 0.04 + 0.1}s` }}>
              <span className="mm-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="mm-tc">{l.labelKey ? t(l.labelKey) : (window.LANG === 'en' ? 'Business services' : '企業營運服務')}</span>
              <span className="mm-en">{l.en}</span>
              <ArrowUpRight size={14}/>
            </a>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <a href="https://www.hurricanesoft.com.tw/pipeline" target="_blank" rel="noopener" className="mobile-lf" onClick={onClose}>
            <span>{t('mobile.lf')}</span>
            <ArrowUpRight />
          </a>
          <a href="index-book.html" className="btn btn-primary mobile-cta" onClick={onClose}>
            {t('mobile.cta')}
            <ArrowRight />
          </a>
        </div>
      </div>
    </div>
  );
}

function StickyTOC() {
  const sections = [
    { id: 'hero', label: t('toc.hero') },
    { id: 'trust', label: t('toc.trust') },
    { id: 'why', label: t('toc.why') },
    { id: 'secure', label: t('toc.secure') },
    { id: 'services', label: t('toc.services') },
    { id: 'pricing', label: t('toc.pricing') },
    { id: 'systems', label: t('toc.systems') },
    { id: 'timeline', label: t('toc.timeline') },
    { id: 'tech', label: t('toc.tech') },
    { id: 'oss', label: t('toc.oss') },
    { id: 'faq', label: t('toc.faq') },
    { id: 'cta', label: t('toc.cta') },
  ];
  const [active, setActive] = useState('hero');
  useEffect(() => {
    const handler = () => {
      const els = sections.map(s => document.getElementById(s.id)).filter(Boolean);
      const y = window.scrollY + window.innerHeight * 0.35;
      let cur = sections[0].id;
      for (const el of els) {
        if (el.offsetTop <= y) cur = el.id;
      }
      setActive(cur);
    };
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);
  return (
    <nav className="sticky-toc" aria-label={window.LANG === 'en' ? 'Page contents' : '頁面目錄'}>
      {sections.map(s => (
        <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'active' : ''}>
          <span className="dot"></span>
          <span>{s.label}</span>
        </a>
      ))}
    </nav>
  );
}

function BottomDock() {
  return (
    <div className="bottom-dock">
      <a className="item" href="tel:+886921107206" aria-label={window.LANG === 'en' ? 'Phone' : '電話'}>
        <Phone size={14}/>
        <span className="dock-label">0921-107-206</span>
      </a>
      <span className="divider"></span>
      <a className="item" href="mailto:cancleeric@gmail.com" aria-label="Email">
        <Mail size={14}/>
        <span className="dock-label">cancleeric@gmail.com</span>
      </a>
      <span className="divider divider-mobile-show"></span>
      <a className="item dock-lf" href="https://www.hurricanesoft.com.tw/pipeline" target="_blank" rel="noopener" aria-label="LF Pipeline">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <path d="M8 1.5C8 1.5 6.5 5 4 6.5C6.5 8 8 11.5 8 14.5C8 11.5 9.5 8 12 6.5C9.5 5 8 1.5 8 1.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
        </svg>
        <span className="dock-label">LF Pipeline</span>
      </a>
      <span className="divider"></span>
      <a className="item cta" href="index-book.html">
        <span className="dock-cta-text">{t('nav.cta')} →</span>
      </a>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = event => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      event.preventDefault();
      setMenuOpen(false);
      document.querySelector('.nav-hamburger')?.focus();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen]);
  return (
    <>
      <Nav onMenuOpen={() => setMenuOpen(true)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <TrustBar />
        <WhyStudio />
        <SecureNote />
        <Services />
        <Pricing />
        <Systems />
        <Timeline />
        <TechStack />
        <OpenSourceProjects />
        <FAQ />
        <CTA />
      </main>
      <StickyTOC />
      <BottomDock />
      {/* --text-mid 而非 --text-dim：footer 含公司名/統編/負責人等資訊，--text-dim 深版僅 ~2.3:1 近乎不可見 */}
      <footer style={{ padding: '40px 16px 140px', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-mid)', letterSpacing: '0.08em', borderTop: '1px solid var(--border-subtle)' }}>
        <div>{t('footer.copy')}</div>
        <div style={{ marginTop: 12 }}>{t('footer.version')} v9.09 · {t('footer.updated')} 2026-12-28</div>
        {/* 低調入口：noindex 面試簡報，只給頁尾小連結，不進主 nav（受眾＝面試官，非接案客戶）*/}
        <div style={{ marginTop: 12 }}>
          <a href="interview.html" style={{ color: 'var(--text-low)', textDecoration: 'none', borderBottom: '1px solid var(--border-subtle)', paddingBottom: 1 }}>
            {t('footer.interview')} →
          </a>
        </div>
      </footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
