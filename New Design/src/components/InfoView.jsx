import React, { useState } from 'react';
import { OPLEIDINGEN } from '../data/content';
import styles from './InfoView.module.css';

export default function InfoView({ onShowOnMap }) {
  const [openId, setOpenId] = useState(OPLEIDINGEN[0].id + '_0');
  const toggle = (uid) => setOpenId(prev => prev === uid ? null : uid);

  return (
    <div className={styles.wrap}>
      <div className={styles.pageHeader}>
        <div className={styles.eyebrow}>Mediacollege Amsterdam</div>
        <h2 className={styles.pageTitle}>Informatie per opleiding</h2>
      </div>

      <div className={styles.list}>
        {OPLEIDINGEN.map((op, i) => {
          const uid    = op.id + '_' + i;
          const isOpen = openId === uid;
          return (
            <div key={uid} className={styles.item} style={{animationDelay:`${i*0.05}s`}}>
              <button
                className={`${styles.toggleBtn} ${isOpen ? styles.toggleBtnOpen : ''}`}
                onClick={() => toggle(uid)}>
                <div className={styles.toggleLeft}>
                  <span className={styles.toggleNum}>{String(i+1).padStart(2,'0')}</span>
                  <span className={`${styles.toggleName} ${isOpen ? styles.toggleNameOpen : ''}`}>{op.name}</span>
                </div>
                <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}>▼</span>
              </button>

              <div className={`${styles.bodyWrap} ${isOpen ? styles.bodyWrapOpen : ''}`}>
                <div className={styles.body}>
                  <div className={styles.bodyInner}>
                    <p className={styles.desc}>{op.description}</p>

                    <p className={styles.sectionLabel}>Carriere mogelijkheden</p>
                    <div className={styles.carList}>
                      {op.carriere.map((c, ci) => (
                        <div key={ci} className={styles.carRow} style={{animationDelay:isOpen?`${ci*0.08}s`:'0s'}}>
                          <span className={styles.radioCircle} />
                          <span className={styles.carLabel}>{c}</span>
                          <div className={styles.carImg}>
                            <svg viewBox="0 0 100 60" className={styles.carImgSvg}>
                              <rect width="100" height="60" fill="#111"/>
                              <line x1="0" y1="0" x2="100" y2="60" stroke="#222" strokeWidth="1.5"/>
                              <line x1="100" y1="0" x2="0" y2="60" stroke="#222" strokeWidth="1.5"/>
                            </svg>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className={styles.metaGrid}>
                      <span className={styles.metaKey}>Duur</span>
                      <span className={styles.metaVal}>{op.duur}</span>
                      <span className={styles.metaKey}>Stages</span>
                      <span className={styles.metaVal}>{op.stages}</span>
                      <span className={styles.metaKey}>Code</span>
                      <span className={styles.metaVal}>{op.code}</span>
                    </div>

                    {onShowOnMap && (
                      <button className={styles.mapBtn} onClick={() => onShowOnMap(op.id)}>
                        <span className={styles.mapBtnText}>📍 Bekijk op plattegrond</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
