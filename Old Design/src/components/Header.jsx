import React from 'react';
import styles from './Header.module.css';

export default function Header({ menuOpen, onMenuToggle, activeView, onNavigate, activeFloor, onFloorChange }) {
  const isMap = activeView === 'map';
  return (
    <header className={styles.header}>
      <button
        className={`${styles.burgerBtn} ${menuOpen ? styles.open : ''}`}
        onClick={onMenuToggle} aria-label="Menu"
      >
        <span /><span /><span />
      </button>

      {isMap ? (
        <h1 className={styles.title}>Plattegrond Mediacollege</h1>
      ) : (
        <button className={styles.backBtn} onClick={() => onNavigate('map')}>
          ← Home
        </button>
      )}

      <div className={styles.right}>
        <span className={styles.logoIcon}>⌂△</span>
        {isMap && (
          <div className={styles.floorTabs}>
            {[0,1,2,3].map(f => (
              <button key={f}
                className={`${styles.floorTab} ${activeFloor === f ? styles.active : ''}`}
                onClick={() => onFloorChange(f)}>{f}</button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
