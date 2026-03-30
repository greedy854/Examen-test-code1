import React from 'react';
import styles from './BurgerMenu.module.css';

const NAV_ITEMS = [
  { label: 'Home (plattegrond)', view: 'map',       icon: '⌂' },
  { label: 'Informatie per opleiding', view: 'info', icon: '①' },
  { label: 'Verhalen van studenten',   view: 'verhalen', icon: '💬' },
  { label: 'Activiteiten',             view: 'activiteiten', icon: '■' },
  { label: 'Contact met MA',           view: 'contact', icon: '■' },
];

export default function BurgerMenu({ open, onClose, onNavigate, activeView }) {
  return (
    <>
      <div className={`${styles.overlay} ${open ? styles.open : ''}`} onClick={onClose} />
      <nav className={`${styles.drawer} ${open ? styles.open : ''}`}>
        <div className={styles.drawerHeader}>
          <button className={`${styles.closeBtn} ${open ? styles.open : ''}`} onClick={onClose}>
            <span /><span /><span />
          </button>
          <div className={styles.drawerTitleWrap}>
            <span className={styles.drawerTitle}>Mediacollege Amsterdam</span>
            <span className={styles.drawerIcon}>⌂△</span>
          </div>
        </div>

        <ul className={styles.navList}>
          {NAV_ITEMS.map(item => (
            <li key={item.view}>
              <button
                className={`${styles.navItem} ${activeView === item.view ? styles.activeItem : ''}`}
                onClick={() => { onNavigate(item.view); onClose(); }}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
