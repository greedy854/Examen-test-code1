import React, { useState, useEffect } from 'react';
import styles from './Header.module.css';

export default function Header({ menuOpen, onMenuToggle, activeView, onNavigate, activeFloor, onFloorChange, onSearchOpen }) {
  const isMap  = activeView === 'map';
  const [key, setKey] = useState(0);
  useEffect(() => { setKey(k=>k+1); }, [activeView]);

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <button className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`} onClick={onMenuToggle}>
          <span /><span /><span />
        </button>

        <div key={key} className={styles.titleArea}>
          {isMap ? (
            <div className={styles.brand}>
              <div className={styles.brandDot} />
              <span className={styles.brandName}>Mediacollege Amsterdam</span>
            </div>
          ) : (
            <button className={styles.backBtn} onClick={() => onNavigate('map')}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Plattegrond
            </button>
          )}
        </div>

        <div className={styles.actions}>
          {isMap && (
            <>
              {/* Floor picker */}
              <div className={styles.floors}>
                {[0,1,2,3].map(f => (
                  <button key={f}
                    className={`${styles.floorBtn} ${activeFloor===f ? styles.floorActive : ''}`}
                    onClick={() => onFloorChange(f)}>
                    {f}
                  </button>
                ))}
              </div>
            </>
          )}
          <div className={styles.logoMark}>
            <div className={styles.logoDot} />
            <div className={styles.logoRing} />
          </div>
        </div>
      </div>
      {/* Progress line at bottom */}
      <div className={styles.progressLine} />
    </header>
  );
}
