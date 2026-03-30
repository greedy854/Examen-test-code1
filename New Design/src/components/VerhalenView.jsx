import React, { useState } from 'react';
import { VERHALEN, OPLEIDINGEN } from '../data/content';
import styles from './VerhalenView.module.css';

export default function VerhalenView() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? VERHALEN : VERHALEN.filter(v => v.opleiding === filter);
  const getOpl   = id => OPLEIDINGEN.find(o => o.id === id)?.name || id;

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <div className={styles.eyebrow}>Mediacollege Amsterdam</div>
        <h2 className={styles.title}>Verhalen van studenten</h2>
      </div>

      <div className={styles.filterBar}>
        <select className={styles.select} value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">Alle opleidingen</option>
          {OPLEIDINGEN.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
        </select>
      </div>

      <div className={styles.list}>
        {filtered.map((v, i) => (
          <div key={v.id} className={styles.card} style={{animationDelay:`${i*0.07}s`}}>
            <div className={styles.imgBox}>
              <svg viewBox="0 0 80 80" width="80" height="80">
                <rect width="80" height="80" fill="#111" rx="4"/>
                <line x1="0" y1="0" x2="80" y2="80" stroke="#222" strokeWidth="1.5"/>
                <line x1="80" y1="0" x2="0" y2="80" stroke="#222" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className={styles.cardBody}>
              <p className={styles.naam}>{v.naam}</p>
              <p className={styles.opl}>{getOpl(v.opleiding)}</p>
              <p className={styles.tekst}>{v.tekst}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
