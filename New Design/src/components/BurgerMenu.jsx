import React from 'react';
import styles from './BurgerMenu.module.css';

const NAV = [
  { label:'Home (plattegrond)',       view:'map',          icon:'⌂',  tag:'Kaart' },
  { label:'Informatie per opleiding', view:'info',         icon:'ⓘ',  tag:'Studies' },
  { label:'Verhalen van studenten',   view:'verhalen',     icon:'💬', tag:'Stories' },
  { label:'Activiteiten',             view:'activiteiten', icon:'◈',  tag:'Programma' },
  { label:'Contact met MA',           view:'contact',      icon:'✉',  tag:'Contact' },
];

export default function BurgerMenu({ open, onClose, onNavigate, activeView }) {
  return (
    <>
      <div className={`${styles.overlay} ${open?styles.overlayOpen:''}`} onClick={onClose} />
      <nav className={`${styles.drawer} ${open?styles.drawerOpen:''}`}>
        {/* Decorative top accent */}
        <div className={styles.accent} />

        <div className={styles.top}>
          <div className={styles.topBrand}>
            <div className={styles.brandMark}>
              <div className={styles.markInner} />
            </div>
            <div>
              <div className={styles.brandLabel}>MEDIACOLLEGE</div>
              <div className={styles.brandSub}>Amsterdam — Open Dag</div>
            </div>
          </div>
          <button className={`${styles.closeX} ${open?styles.closeXOpen:''}`} onClick={onClose}>
            <span /><span />
          </button>
        </div>

        <div className={styles.divider} />

        <ul className={styles.list}>
          {NAV.map((item,i) => {
            const active = activeView === item.view;
            return (
              <li key={item.view} className={styles.li}
                style={{animationDelay: open ? `${0.05+i*0.07}s` : '0s'}}>
                <button
                  className={`${styles.item} ${active?styles.itemActive:''}`}
                  onClick={() => { onNavigate(item.view); onClose(); }}>

                  {active && <div className={styles.activeBar} />}

                  <div className={`${styles.iconWrap} ${active?styles.iconActive:''}`}>
                    <span className={styles.iconGlyph}>{item.icon}</span>
                  </div>

                  <div className={styles.itemText}>
                    <span className={styles.itemLabel}>{item.label}</span>
                    <span className={styles.itemTag}>{item.tag}</span>
                  </div>

                  {active && <div className={styles.activePing} />}

                  <svg className={styles.arrow} width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>

        <div className={styles.footer}>
          <div className={styles.footerLine} />
          <div className={styles.footerBadge}>
            <div className={styles.footerDot} />
            <span>Open Dag 2025</span>
          </div>
        </div>
      </nav>
    </>
  );
}
