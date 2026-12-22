// Collaboration checklist: no unsupported competitor ranking.
function WhyStudio() {
  const rows = ['01', '02', '03', '04', '05', '06'];
  return (
    <section id="why" className="section why-section">
      <style>{`
        .why-section { padding-top: 140px; }
        .engagement-checklist { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .engagement-item { padding: 24px; border: 1px solid var(--border); border-radius: var(--r-md); background: var(--surface-1); }
        .engagement-item dt { font-size: 20px; color: var(--text-hi); margin-bottom: 12px; font-weight: 600; }
        .engagement-item dd { margin: 0; color: var(--text-mid); line-height: 1.8; }
        @media (max-width: 560px) { .engagement-checklist { grid-template-columns: 1fr; } }
      `}</style>
      <div className="container">
        <SectionHead label="03 / WORKING TOGETHER" title={<span dangerouslySetInnerHTML={{ __html: t('why.section.title') }} />} sub={t('why.section.sub')} />
        <dl className="engagement-checklist">
          {rows.map(n => <div className="engagement-item" key={n}>
            <dt>{t(`why.row.${n}.label`)}</dt>
            <dd>{t(`why.studio.row.${n}`)}</dd>
          </div>)}
        </dl>
      </div>
    </section>
  );
}

// 安全驗收信任區塊 — 正面處理「自動化＝洞多」異議
function SecureNote() {
  return (
    <section id="secure" className="section secure-section">
      <style>{`
        .secure-section { padding-top: 40px; }
        .secure-note {
          padding: 30px 34px;
          background: var(--surface-1);
          border: 1px solid var(--border);
          border-left: 3px solid var(--orange);
          border-radius: var(--r-md);
        }
        .secure-note__eyebrow {
          font-family: var(--font-mono);
          font-size: 11px; letter-spacing: 0.16em;
          color: var(--orange); margin-bottom: 10px;
        }
        .secure-note__title {
          font-family: var(--font-tc);
          font-size: clamp(22px, 2.6vw, 30px);
          font-weight: 600; letter-spacing: -0.02em;
          color: var(--text-hi); margin-bottom: 12px;
        }
        .secure-note__lead {
          font-family: var(--font-tc);
          font-size: 15px; line-height: 1.7;
          color: var(--text-mid); margin-bottom: 16px;
        }
        .secure-note__list { display: flex; flex-direction: column; gap: 9px; }
        .secure-note__list li {
          font-family: var(--font-tc);
          font-size: 14px; line-height: 1.6;
          color: var(--text-mid);
          padding-left: 20px; position: relative;
        }
        .secure-note__list li::before {
          content: "▸"; position: absolute; left: 0;
          color: var(--orange); font-size: 12px; top: 2px;
        }
        .secure-note__list strong { color: var(--text-hi); font-weight: 600; }
        @media (max-width: 560px) { .secure-note { padding: 22px 20px; } }
      `}</style>
      <div className="container">
        <div className="secure-note">
          <div className="secure-note__eyebrow">SECURITY VALIDATION</div>
          <div className="secure-note__title">{t('secure.title')}</div>
          <p className="secure-note__lead">{t('secure.lead')}</p>
          <ul className="secure-note__list">
            <li dangerouslySetInnerHTML={{ __html: t('secure.li1') }} />
            <li dangerouslySetInnerHTML={{ __html: t('secure.li2') }} />
            <li dangerouslySetInnerHTML={{ __html: t('secure.li3') }} />
          </ul>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { WhyStudio, SecureNote });
