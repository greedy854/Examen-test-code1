import React, { useState } from 'react';
import { VERHALEN, OPLEIDINGEN } from '../data/content';
import styles from './VerhalenView.module.css';

export default function VerhalenView() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all'
    ? VERHALEN
    : VERHALEN.filter(v => v.opleiding === filter);

  const getOpl = (id) => OPLEIDINGEN.find(o => o.id === id)?.name || id;

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.headerIcon}>💬</span>
        <h2 className={styles.headerTitle}>Verhalen van studenten</h2>
      </div>

      <div className={styles.filterRow}>
        <select className={styles.select} value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">Alle opleidingen</option>
          {OPLEIDINGEN.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
        </select>
      </div>

      <div className={styles.list}>
        {filtered.map(v => (
          <div key={v.id} className={styles.card}>
            <div className={styles.cardImg}>
              <div className={styles.imgPlaceholder}>
                <div className={styles.imgX} />
              </div>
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
