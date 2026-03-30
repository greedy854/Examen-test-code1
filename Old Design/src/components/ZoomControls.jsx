import React from 'react';
import styles from './ZoomControls.module.css';

export default function ZoomControls({ onZoomIn, onZoomOut, onReset }) {
  return (
    <div className={styles.wrap}>
      <button className={styles.btn} onClick={onZoomIn} title="Inzoomen">+</button>
      <button className={styles.btn} onClick={onReset} title="Reset">⌂</button>
      <button className={styles.btn} onClick={onZoomOut} title="Uitzoomen">−</button>
    </div>
  );
}
