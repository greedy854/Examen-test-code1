import React, { useState } from 'react';
import { OPLEIDINGEN } from '../data/content';
import styles from './InfoView.module.css';

export default function InfoView({ onShowOnMap }) {
  const [selectedId, setSelectedId] = useState(OPLEIDINGEN[0].id + '_0');
  const [openIds, setOpenIds]       = useState(new Set([OPLEIDINGEN[0].id + '_0']));

  const toggle = (uid) => {
    setOpenIds(prev => {
      const next = new Set(prev);
      if (next.has(uid)) next.delete(uid); else { next.clear(); next.add(uid); }
      return next;
    });
    setSelectedId(uid);
  };

  const selected = OPLEIDINGEN.find((o, i) => (o.id + '_' + i) === selectedId);

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.headerIcon}>①</span>
        <h2 className={styles.headerTitle}>Informatie per opleiding</h2>
      </div>

      <div className={styles.list}>
        {OPLEIDINGEN.map((op, i) => {
          const uid   = op.id + '_' + i;
          const isOpen = openIds.has(uid);
          return (
            <div key={uid} className={styles.item}>
              <button
                className={`${styles.itemBtn} ${isOpen ? styles.itemBtnOpen : ''}`}
                onClick={() => toggle(uid)}
              >
                <span className={styles.itemName}>{op.name}</span>
                <span className={styles.chevron}>v</span>
              </button>

              {isOpen && (
                <div className={styles.itemBody}>
                  <p className={styles.desc}>{op.description}</p>

                  <p className={styles.subLabel}>Carriere mogelijkheden:</p>
                  <div className={styles.carriere}>
                    {op.carriere.map((c, ci) => (
                      <div key={ci} className={styles.carItem}>
                        <span className={styles.radio} />
                        <span>{c}</span>
                        <div className={styles.imgPlaceholder}>
                          <span className={styles.imgX}>✕</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className={styles.infoGrid}>
                    <span className={styles.infoKey}>Duur:</span>
                    <span className={styles.infoVal}>{op.duur}</span>
                    <span className={styles.infoKey}>Stages:</span>
                    <span className={styles.infoVal}>{op.stages}</span>
                    <span className={styles.infoKey}>Code:</span>
                    <span className={styles.infoVal}>{op.code}</span>
                  </div>

                  {onShowOnMap && (
                    <button className={styles.mapBtn} onClick={() => onShowOnMap(op.id)}>
                      📍 Bekijk op plattegrond
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
