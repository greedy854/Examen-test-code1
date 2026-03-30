import React from 'react';
import styles from './ZoomControls.module.css';
export default function ZoomControls({ onZoomIn, onZoomOut, onReset }) {
  return (
    <div className={styles.wrap}>
      {[{l:'+',fn:onZoomIn,t:'Inzoomen'},{l:'⌂',fn:onReset,t:'Reset'},{l:'−',fn:onZoomOut,t:'Uitzoomen'}].map(b=>(
        <button key={b.l} className={styles.btn} onClick={b.fn} title={b.t}>{b.l}</button>
      ))}
    </div>
  );
}
