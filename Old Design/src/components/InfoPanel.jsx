import React, { useState } from 'react';
import { OPLEIDINGEN } from '../data/content';
import styles from './InfoPanel.module.css';

export default function InfoPanel({ onShowOnMap }) {
  const [openId, setOpenId] = useState(OPLEIDINGEN[0].id);

  const toggle = id => setOpenId(prev => (prev === id ? null : id));

  return (
    <aside className={styles.panel}>
      <div className={styles.panelTitle}>Informatie per opleiding</div>

      <div className={styles.list}>
        {OPLEIDINGEN.map(op => {
          const isOpen = openId === op.id;
          return (
            <div key={op.id} className={styles.item}>
              <button
                className={`${styles.itemHeader} ${isOpen ? styles.active : ''}`}
                onClick={() => toggle(op.id)}
              >
                <span className={styles.itemName}>{op.name}</span>
                <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}>
                  ▼
                </span>
              </button>

              <div className={`${styles.itemBody} ${isOpen ? styles.itemBodyOpen : ''}`}>
                <div className={styles.inner}>
                  <div className={styles.actTag}>Activiteiten</div>
                  <p className={styles.activiteit}>{op.activiteit}</p>

                  <table className={styles.infoTable}>
                    <tbody>
                      <tr>
                        <td className={styles.infoKey}>Duur</td>
                        <td className={styles.infoVal}>{op.duur}</td>
                      </tr>
                      <tr>
                        <td className={styles.infoKey}>Stages</td>
                        <td className={styles.infoVal}>{op.stages}</td>
                      </tr>
                      <tr>
                        <td className={styles.infoKey}>Code</td>
                        <td className={styles.infoVal}>
                          <span className={styles.code}>{op.code}</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <button
                    className={styles.mapBtn}
                    onClick={() => onShowOnMap(op.id)}
                  >
                    📍 Bekijk op plattegrond
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
