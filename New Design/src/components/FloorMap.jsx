import React, { useRef, useEffect, useState } from 'react';
import { ROOMS } from '../data/rooms';
import styles from './FloorMap.module.css';

const IMG_W = 1600, IMG_H = 1448;

export default function FloorMap({ fromRoom, toRoom, highlightRoom, routePath, animating, onAnimationEnd, zoom }) {
  const pathRef = useRef(null);
  const [pathLen, setPathLen] = useState(3000);
  const [showArrow, setShowArrow] = useState(false);

  useEffect(() => {
    if (pathRef.current && routePath) {
      try { setPathLen(pathRef.current.getTotalLength() || 3000); } catch(_) {}
      setShowArrow(false);
    }
  }, [routePath]);

  useEffect(() => {
    if (animating) { setShowArrow(false); }
    else if (routePath) { setTimeout(() => setShowArrow(true), 200); }
  }, [animating, routePath]);

  const px = xp => (xp/100)*IMG_W;
  const py = yp => (yp/100)*IMG_H;

  const fromCoord = fromRoom      ? ROOMS[fromRoom]      : null;
  const toCoord   = toRoom        ? ROOMS[toRoom]        : null;
  const hlCoord   = highlightRoom ? ROOMS[highlightRoom] : null;

  return (
    <div className={styles.wrap}>
      <div className={styles.inner} style={{transform:`scale(${zoom})`}}>
        <img src="/floormap.png" alt="Plattegrond" className={styles.mapImg} draggable={false} />

        <svg className={styles.overlay} viewBox={`0 0 ${IMG_W} ${IMG_H}`} preserveAspectRatio="xMidYMid meet">
          <defs>
            <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="12" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <filter id="markerGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="18" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#aa00ff"/>
              <stop offset="50%"  stopColor="#e040fb"/>
              <stop offset="100%" stopColor="#00e5ff"/>
            </linearGradient>
            <filter id="routeGlow">
              <feGaussianBlur stdDeviation="6" result="b"/>
              <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>

            {/* Marker gradient fills */}
            <radialGradient id="fromGrad" cx="50%" cy="30%">
              <stop offset="0%" stopColor="#f0a0ff"/>
              <stop offset="100%" stopColor="#aa00ff"/>
            </radialGradient>
            <radialGradient id="toGrad" cx="50%" cy="30%">
              <stop offset="0%" stopColor="#80f8ff"/>
              <stop offset="100%" stopColor="#0090a0"/>
            </radialGradient>
          </defs>

          {/* Dim room dots */}
          {Object.entries(ROOMS).map(([id, room]) => {
            const active = id===fromRoom||id===toRoom||id===highlightRoom;
            if (active) return null;
            return (
              <circle key={id} cx={px(room.xp)} cy={py(room.yp)} r={7}
                fill="rgba(224,64,251,0.15)" stroke="rgba(224,64,251,0.3)" strokeWidth="1.5"/>
            );
          })}

          {/* Route shadow (blurred duplicate) */}
          {routePath && (
            <path d={routePath} fill="none" stroke="rgba(224,64,251,0.2)"
              strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" filter="url(#softGlow)"
              strokeDasharray={pathLen} strokeDashoffset={animating ? 0 : pathLen}
              style={{transition: animating ? 'stroke-dashoffset 3.5s cubic-bezier(0.3,0,0.7,1)' : 'none'}}
            />
          )}

          {/* Main route path */}
          {routePath && (
            <path ref={pathRef} d={routePath} fill="none"
              stroke="url(#routeGrad)" strokeWidth="7"
              strokeLinecap="round" strokeLinejoin="round"
              filter="url(#routeGlow)"
              strokeDasharray={pathLen}
              strokeDashoffset={animating ? 0 : pathLen}
              style={{transition: animating ? 'stroke-dashoffset 3.5s cubic-bezier(0.3,0,0.7,1)' : 'none'}}
              onTransitionEnd={onAnimationEnd}
            />
          )}

          {/* Dashed overlay on route for extra detail */}
          {routePath && !animating && showArrow && (
            <path d={routePath} fill="none" stroke="rgba(255,255,255,0.25)"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              strokeDasharray="20 30"
              style={{animation:'shimmer 2s linear infinite'}}
            />
          )}

          {/* Highlight marker */}
          {hlCoord && !fromCoord && !toCoord && (
            <g filter="url(#markerGlow)">
              <circle cx={px(hlCoord.xp)} cy={py(hlCoord.yp)} r={28} fill="rgba(224,64,251,0.1)" className={styles.pulse}/>
              <circle cx={px(hlCoord.xp)} cy={py(hlCoord.yp)} r={16} fill="rgba(224,64,251,0.2)"/>
              <circle cx={px(hlCoord.xp)} cy={py(hlCoord.yp)} r={10} fill="url(#fromGrad)"/>
              <circle cx={px(hlCoord.xp)} cy={py(hlCoord.yp)} r={4}  fill="white" opacity="0.9"/>
              <text x={px(hlCoord.xp)} y={py(hlCoord.yp)-28} textAnchor="middle"
                fill="#e040fb" fontSize="22" fontFamily="'Outfit',sans-serif" fontWeight="600"
                style={{filter:'drop-shadow(0 2px 6px rgba(0,0,0,0.9))'}}>
                {hlCoord.label}
              </text>
            </g>
          )}

          {/* FROM marker */}
          {fromCoord && (
            <g filter="url(#markerGlow)">
              <circle cx={px(fromCoord.xp)} cy={py(fromCoord.yp)} r={32} fill="rgba(224,64,251,0.08)" className={styles.pulse}/>
              <circle cx={px(fromCoord.xp)} cy={py(fromCoord.yp)} r={18} fill="rgba(224,64,251,0.18)"/>
              <circle cx={px(fromCoord.xp)} cy={py(fromCoord.yp)} r={11} fill="url(#fromGrad)"/>
              <circle cx={px(fromCoord.xp)} cy={py(fromCoord.yp)} r={4}  fill="white" opacity="0.95"/>
              {/* Label pill */}
              <rect x={px(fromCoord.xp)-80} y={py(fromCoord.yp)-70} width="160" height="30" rx="15"
                fill="rgba(10,10,18,0.85)" stroke="rgba(224,64,251,0.4)" strokeWidth="1"/>
              <text x={px(fromCoord.xp)} y={py(fromCoord.yp)-49} textAnchor="middle"
                fill="#e040fb" fontSize="18" fontFamily="'Outfit',sans-serif" fontWeight="600">
                {fromCoord.label}
              </text>
            </g>
          )}

          {/* TO marker */}
          {toCoord && (
            <g filter="url(#markerGlow)">
              <circle cx={px(toCoord.xp)} cy={py(toCoord.yp)} r={32} fill="rgba(0,229,255,0.08)" className={styles.pulse}/>
              <circle cx={px(toCoord.xp)} cy={py(toCoord.yp)} r={18} fill="rgba(0,229,255,0.15)"/>
              <circle cx={px(toCoord.xp)} cy={py(toCoord.yp)} r={11} fill="url(#toGrad)"/>
              <circle cx={px(toCoord.xp)} cy={py(toCoord.yp)} r={4}  fill="white" opacity="0.95"/>
              <rect x={px(toCoord.xp)-80} y={py(toCoord.yp)-70} width="160" height="30" rx="15"
                fill="rgba(10,10,18,0.85)" stroke="rgba(0,229,255,0.4)" strokeWidth="1"/>
              <text x={px(toCoord.xp)} y={py(toCoord.yp)-49} textAnchor="middle"
                fill="#00e5ff" fontSize="18" fontFamily="'Outfit',sans-serif" fontWeight="600">
                {toCoord.label}
              </text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
