import React from 'react';
import { ROOMS } from '../data/rooms';
import styles from './RoutePanel.module.css';

const ROOM_OPTIONS = Object.entries(ROOMS).map(([id, r]) => ({ id, label: r.label }));

export default function RoutePanel({
  fromRoom, toRoom,
  onFromChange, onToChange,
  onRoute, onClear,
  animating,
}) {
  return (
    <div className={styles.panel}>
      <div className={styles.inputs}>
        {/* FROM */}
        <div className={styles.inputGroup}>
          <label className={styles.label}>
            <span className={styles.dot} />
            Ik ben nu bij:
          </label>
          <select
            className={styles.select}
            value={fromRoom || ''}
            onChange={e => onFromChange(e.target.value || null)}
          >
            <option value="">— Kies locatie —</option>
            {ROOM_OPTIONS.map(r => (
              <option key={r.id} value={r.id}>{r.label}</option>
            ))}
          </select>
        </div>

        {/* TO */}
        <div className={styles.inputGroup}>
          <label className={styles.label}>
            <span className={`${styles.dot} ${styles.dest}`} />
            Ik wil naar:
          </label>
          <select
            className={styles.select}
            value={toRoom || ''}
            onChange={e => onToChange(e.target.value || null)}
          >
            <option value="">— Kies locatie —</option>
            {ROOM_OPTIONS.map(r => (
              <option key={r.id} value={r.id}>{r.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.actions}>
        <button
          className={styles.routeBtn}
          onClick={onRoute}
          disabled={!fromRoom || !toRoom || fromRoom === toRoom || animating}
        >
          {animating ? '…' : '▶ Bekijk route'}
        </button>
        <button className={styles.clearBtn} onClick={onClear}>
          Wis
        </button>
      </div>

      {/* Quick grid of all rooms */}
      <div className={styles.locGrid}>
        {ROOM_OPTIONS.map(r => (
          <button
            key={r.id}
            className={`${styles.locChip} ${fromRoom === r.id || toRoom === r.id ? styles.active : ''}`}
            onClick={() => {
              if (!fromRoom) onFromChange(r.id);
              else if (!toRoom && r.id !== fromRoom) onToChange(r.id);
              else onFromChange(r.id);
            }}
          >
            <span className={`${styles.chipDot} ${fromRoom === r.id || toRoom === r.id ? styles.activeDot : ''}`} />
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
}
