import React, { useState } from 'react';
import { OPLEIDINGEN } from '../data/content';
import styles from './ActiviteitenView.module.css';

function buildTimeline(filterOpl, filterType) {
  const all = [];
  OPLEIDINGEN.forEach(op => {
    op.activiteiten.forEach(act => {
      all.push({ opleiding:op.name, oplId:op.id, tijd:act.tijd, type:act.type });
    });
  });
  let res = all;
  if (filterOpl  !== 'all') res = res.filter(a => a.oplId === filterOpl);
  if (filterType !== 'all') res = res.filter(a => a.type  === filterType);
  res.sort((a,b) => a.tijd.localeCompare(b.tijd));
  return res;
}

function groupByTime(items) {
  const map = {};
  items.forEach(item => { if (!map[item.tijd]) map[item.tijd]=[]; map[item.tijd].push(item); });
  return Object.entries(map).sort(([a],[b]) => a.localeCompare(b));
}

const TYPES = ['all','Voorlichting','Demo','Workshop','Show','Portfolio show','Redactie live'];

export default function ActiviteitenView() {
  const [filterOpl,  setFilterOpl]  = useState('all');
  const [filterType, setFilterType] = useState('all');
  const grouped = groupByTime(buildTimeline(filterOpl, filterType));

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <div className={styles.eyebrow}>Mediacollege Amsterdam</div>
        <h2 className={styles.title}>Activiteiten</h2>
      </div>

      <div className={styles.filterBar}>
        <select className={styles.select} value={filterOpl} onChange={e=>setFilterOpl(e.target.value)}>
          <option value="all">Alle opleidingen</option>
          {OPLEIDINGEN.map(o=><option key={o.id} value={o.id}>{o.name}</option>)}
        </select>
        <select className={styles.select} value={filterType} onChange={e=>setFilterType(e.target.value)}>
          <option value="all">Soort activiteit</option>
          {TYPES.filter(t=>t!=='all').map(t=><option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className={styles.timeline}>
        {grouped.length === 0 && <p className={styles.empty}>Geen activiteiten gevonden.</p>}
        {grouped.map(([tijd, items], gi) => (
          <div key={tijd} className={styles.group} style={{animationDelay:`${gi*0.05}s`}}>
            <div className={styles.timeCol}>
              <div className={styles.dot}>
                <div className={styles.dotRing} />
              </div>
              {gi < grouped.length-1 && <div className={styles.line} />}
              <span className={styles.timeText}>{tijd}</span>
            </div>
            <div className={styles.items}>
              {items.map((item, ii) => (
                <div key={ii} className={styles.actItem} style={{animationDelay:`${gi*0.05+ii*0.03}s`}}>
                  <span className={styles.actBadge}>{item.type}</span>
                  <span className={styles.actOpl}>{item.opleiding}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
