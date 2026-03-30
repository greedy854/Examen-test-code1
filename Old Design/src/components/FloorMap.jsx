import React, { useRef, useEffect, useState } from 'react';
import { ROOMS } from '../data/rooms';
import styles from './FloorMap.module.css';

const IMG_W = 1600;
const IMG_H = 1448;

export default function FloorMap({
  fromRoom, toRoom, highlightRoom,
  routePath, animating, onAnimationEnd, zoom,
}) {
  const pathRef = useRef(null);
  const [pathLen, setPathLen] = useState(2000);

  useEffect(() => {
    if (pathRef.current && routePath) {
      try { setPathLen(pathRef.current.getTotalLength() || 2000); }
      catch (_) { setPathLen(2000); }
    }
  }, [routePath]);

  // Convert percentage to natural image pixel coords (for viewBox="0 0 1600 1448")
  const px = xp => (xp / 100) * IMG_W;
  const py = yp => (yp / 100) * IMG_H;

  const fromCoord = fromRoom      ? ROOMS[fromRoom]      : null;
  const toCoord   = toRoom        ? ROOMS[toRoom]        : null;
  const hlCoord   = highlightRoom ? ROOMS[highlightRoom] : null;

  return (
    <div className={styles.wrap}>
      <div
        className={styles.inner}
        style={{ transform: `scale(${zoom})` }}
      >
        {/* Floor plan image */}
        <img
          src="/floormap.png"
          alt="Plattegrond Mediacollege"
          className={styles.mapImg}
          draggable={false}
        />

        {/* SVG overlay — viewBox matches natural image size, so % coords line up */}
        <svg
          className={styles.overlay}
          viewBox={`0 0 ${IMG_W} ${IMG_H}`}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <filter id="glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="8" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <linearGradient id="pathGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e040fb"/>
              <stop offset="100%" stopColor="#ff80ff"/>
            </linearGradient>
          </defs>

          {/* Dim dots for every room */}
          {Object.entries(ROOMS).map(([id, room]) => {
            const active = id === fromRoom || id === toRoom || id === highlightRoom;
            return (
              <circle
                key={id}
                cx={px(room.xp)} cy={py(room.yp)}
                r={active ? 0 : 10}
                fill="rgba(224,64,251,0.18)"
                stroke="#e040fb"
                strokeWidth="2"
              />
            );
          })}

          {/* Route path */}
          {routePath && (
            <path
              ref={pathRef}
              d={routePath}
              fill="none"
              stroke="url(#pathGrad)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={pathLen}
              strokeDashoffset={animating ? 0 : pathLen}
              style={{
                transition: animating
                  ? 'stroke-dashoffset 1.6s cubic-bezier(0.4,0,0.2,1)'
                  : 'none',
                filter: 'drop-shadow(0 0 12px rgba(224,64,251,0.95))',
              }}
              onTransitionEnd={onAnimationEnd}
            />
          )}

          {/* Highlight marker */}
          {hlCoord && !fromCoord && !toCoord && (
            <g filter="url(#glow)">
              <circle cx={px(hlCoord.xp)} cy={py(hlCoord.yp)} r={24} fill="rgba(224,64,251,0.15)" className={styles.pulse}/>
              <circle cx={px(hlCoord.xp)} cy={py(hlCoord.yp)} r={13} fill="#e040fb"/>
              <circle cx={px(hlCoord.xp)} cy={py(hlCoord.yp)} r={5}  fill="#fff"/>
              <text x={px(hlCoord.xp)} y={py(hlCoord.yp) - 22}
                textAnchor="middle" fill="#e040fb" fontSize="22"
                fontFamily="'Space Mono',monospace" fontWeight="700"
                style={{filter:'drop-shadow(0 2px 4px #000)'}}>
                {hlCoord.label}
              </text>
            </g>
          )}

          {/* FROM marker */}
          {fromCoord && (
            <g filter="url(#glow)">
              <circle cx={px(fromCoord.xp)} cy={py(fromCoord.yp)} r={24} fill="rgba(224,64,251,0.2)" className={styles.pulse}/>
              <circle cx={px(fromCoord.xp)} cy={py(fromCoord.yp)} r={13} fill="#e040fb"/>
              <circle cx={px(fromCoord.xp)} cy={py(fromCoord.yp)} r={5}  fill="#fff"/>
              <text x={px(fromCoord.xp)} y={py(fromCoord.yp) - 22}
                textAnchor="middle" fill="#e040fb" fontSize="22"
                fontFamily="'Space Mono',monospace" fontWeight="700"
                style={{filter:'drop-shadow(0 2px 4px #000)'}}>
                {fromCoord.label}
              </text>
            </g>
          )}

          {/* TO marker */}
          {toCoord && (
            <g filter="url(#glow)">
              <circle cx={px(toCoord.xp)} cy={py(toCoord.yp)} r={24} fill="rgba(255,255,255,0.12)" className={styles.pulse}/>
              <circle cx={px(toCoord.xp)} cy={py(toCoord.yp)} r={13} fill="#fff" stroke="#e040fb" strokeWidth="3"/>
              <circle cx={px(toCoord.xp)} cy={py(toCoord.yp)} r={5}  fill="#e040fb"/>
              <text x={px(toCoord.xp)} y={py(toCoord.yp) - 22}
                textAnchor="middle" fill="#fff" fontSize="22"
                fontFamily="'Space Mono',monospace" fontWeight="700"
                style={{filter:'drop-shadow(0 2px 4px #000)'}}>
                {toCoord.label}
              </text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
