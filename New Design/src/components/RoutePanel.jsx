import React, { useRef, useState } from 'react';
import { ROOMS } from '../data/rooms';
import styles from './RoutePanel.module.css';

const OPTIONS = Object.entries(ROOMS).map(([id,r]) => ({ id, label:r.label }));

function RippleBtn({ className, onClick, disabled, children, style }) {
  const ref = useRef(null);
  const fire = e => {
    if (disabled) return;
    const r = ref.current.getBoundingClientRect();
    const span = document.createElement('span');
    span.className = styles.rippleSpan;
    span.style.left = `${e.clientX-r.left}px`;
    span.style.top  = `${e.clientY-r.top}px`;
    ref.current.appendChild(span);
    setTimeout(() => span.remove(), 700);
    onClick && onClick(e);
  };
  return (
    <button ref={ref} className={className} style={{...style,position:'relative',overflow:'hidden'}}
      onClick={fire} disabled={disabled}>{children}</button>
  );
}

export default function RoutePanel({ fromRoom, toRoom, onFromChange, onToChange, onRoute, onClear, animating }) {
  const [expanded, setExpanded] = useState(false);
  const canRoute = fromRoom && toRoom && fromRoom !== toRoom && !animating;

  return (
    <div className={styles.panel}>
      {/* Glass card */}
      <div className={styles.card}>
        {/* Header row */}
        <div className={styles.cardHeader}>
          <div className={styles.cardTitle}>
            <div className={styles.titleDot} />
            <span>Route plannen</span>
          </div>
          <button className={styles.expandBtn} onClick={() => setExpanded(e=>!e)}>
            {expanded ? 'Minder' : 'Alle locaties'}
            <svg width="12" height="12" viewBox="0 0 12 12" style={{transform:expanded?'rotate(180deg)':'',transition:'transform 0.25s'}}>
              <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Inputs */}
        <div className={styles.inputs}>
          <div className={styles.inputWrap}>
            <div className={styles.inputIcon} style={{background:'var(--pink)'}}>
              <div className={styles.inputDot} />
            </div>
            <select className={styles.sel} value={fromRoom||''} onChange={e=>onFromChange(e.target.value||null)}>
              <option value="">Ik ben nu bij…</option>
              {OPTIONS.map(r=><option key={r.id} value={r.id}>{r.label}</option>)}
            </select>
          </div>

          {/* Swap icon between inputs */}
          <div className={styles.swapLine}>
            <div className={styles.swapDash} />
            <div className={styles.swapDot} />
            <div className={styles.swapDash} />
          </div>

          <div className={styles.inputWrap}>
            <div className={styles.inputIcon} style={{background:'var(--cyan)'}}>
              <div className={styles.inputDot} />
            </div>
            <select className={styles.sel} value={toRoom||''} onChange={e=>onToChange(e.target.value||null)}>
              <option value="">Ik wil naar…</option>
              {OPTIONS.map(r=><option key={r.id} value={r.id}>{r.label}</option>)}
            </select>
          </div>
        </div>

        {/* Action buttons */}
        <div className={styles.btns}>
          <RippleBtn className={`${styles.goBtn} ${canRoute?'':styles.goBtnDisabled}`}
            onClick={onRoute} disabled={!canRoute}>
            {animating ? (
              <span className={styles.dots}><span/><span/><span/></span>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <polygon points="2,1 13,7 2,13" fill="white"/>
                </svg>
                Toon route
              </>
            )}
          </RippleBtn>
          <RippleBtn className={styles.clearBtn} onClick={onClear}>Wis</RippleBtn>
        </div>

        {/* Expandable room grid */}
        <div className={`${styles.grid} ${expanded ? styles.gridOpen : ''}`}>
          <div className={styles.gridInner}>
            <div className={styles.gridLabel}>Alle locaties</div>
            <div className={styles.chips}>
              {OPTIONS.map((r,i) => {
                const active = r.id===fromRoom||r.id===toRoom;
                const isFrom = r.id===fromRoom;
                const isTo   = r.id===toRoom;
                return (
                  <button key={r.id} className={`${styles.chip} ${active?styles.chipActive:''}`}
                    style={{animationDelay:`${i*0.015}s`}}
                    onClick={() => {
                      if (!fromRoom) onFromChange(r.id);
                      else if (!toRoom && r.id!==fromRoom) onToChange(r.id);
                      else onFromChange(r.id);
                    }}>
                    <span className={styles.chipDot}
                      style={{background: isFrom?'var(--pink)': isTo?'var(--cyan)': 'rgba(255,255,255,0.15)'}}/>
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
