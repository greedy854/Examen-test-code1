import React, { useState } from 'react';
import { OPLEIDINGEN } from '../data/content';
import styles from './ActiviteitenView.module.css';

// Build a flat timeline from all opleidingen
function buildTimeline(filterOpl, filterType) {
  const all = [];
  OPLEIDINGEN.forEach(op => {
    op.activiteiten.forEach(act => {
      all.push({ opleiding: op.name, oplId: op.id, tijd: act.tijd, type: act.type });
    });
  });
  let result = all;
  if (filterOpl !== 'all') result = result.filter(a => a.oplId === filterOpl);
  if (filterType !== 'all') result = result.filter(a => a.type === filterType);
  // Sort by time
  result.sort((a, b) => a.tijd.localeCompare(b.tijd));
  return result;
}

// Get unique times for grouping
function groupByTime(items) {
  const map = {};
  items.forEach(item => {
    if (!map[item.tijd]) map[item.tijd] = [];
    map[item.tijd].push(item);
  });
  return Object.entries(map).sort(([a], [b]) => a.localeCompare(b));
}

const ACTIVITY_TYPES = ['all', 'Voorlichting', 'Demo', 'Workshop', 'Show', 'Portfolio show', 'Redactie live'];

export default function ActiviteitenView() {
  const [filterOpl,  setFilterOpl]  = useState('all');
  const [filterType, setFilterType] = useState('all');

  const timeline = buildTimeline(filterOpl, filterType);
  const grouped  = groupByTime(timeline);

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.headerIcon}>■</span>
        <h2 className={styles.headerTitle}>Activiteiten</h2>
      </div>

      <div className={styles.filterRow}>
        <select className={styles.select} value={filterOpl} onChange={e => setFilterOpl(e.target.value)}>
          <option value="all">Alle opleidingen</option>
          {OPLEIDINGEN.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
        </select>
        <select className={styles.select} value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="all">Soort activiteit</option>
          {ACTIVITY_TYPES.filter(t => t !== 'all').map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className={styles.timeline}>
        {grouped.length === 0 && (
          <p className={styles.empty}>Geen activiteiten gevonden.</p>
        )}
        {grouped.map(([tijd, items]) => (
          <div key={tijd} className={styles.timeGroup}>
            <div className={styles.timeLabel}>
              <span className={styles.timeDot} />
              <span className={styles.timeText}>{tijd}</span>
            </div>
            <div className={styles.timeItems}>
              {items.map((item, i) => (
                <div key={i} className={styles.actItem}>
                  <span className={styles.actOpl}>{item.opleiding}:</span>
                  <span className={styles.actType}>{item.type}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
