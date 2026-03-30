import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import BurgerMenu from './components/BurgerMenu';
import FloorMap from './components/FloorMap';
import RoutePanel from './components/RoutePanel';
import ZoomControls from './components/ZoomControls';
import InfoView from './components/InfoView';
import VerhalenView from './components/VerhalenView';
import ActiviteitenView from './components/ActiviteitenView';
import { buildRoutePath } from './data/rooms';
import styles from './App.module.css';

export default function App() {
  const [view,          setView]         = useState('map');   // 'map'|'info'|'verhalen'|'activiteiten'|'contact'
  const [menuOpen,      setMenuOpen]     = useState(false);
  const [activeFloor,   setActiveFloor]  = useState(0);
  const [fromRoom,      setFromRoom]     = useState(null);
  const [toRoom,        setToRoom]       = useState(null);
  const [routePath,     setRoutePath]    = useState(null);
  const [animating,     setAnimating]    = useState(false);
  const [highlightRoom, setHighlight]    = useState(null);
  const [zoom,          setZoom]         = useState(1);

  const navigate = useCallback((v) => {
    setView(v);
    setMenuOpen(false);
  }, []);

  const handleRoute = useCallback(() => {
    if (!fromRoom || !toRoom || fromRoom === toRoom) return;
    const path = buildRoutePath(fromRoom, toRoom);
    setRoutePath(path);
    requestAnimationFrame(() => requestAnimationFrame(() => setAnimating(true)));
    setHighlight(null);
  }, [fromRoom, toRoom]);

  const handleClear = useCallback(() => {
    setFromRoom(null); setToRoom(null);
    setRoutePath(null); setAnimating(false); setHighlight(null);
  }, []);

  const handleAnimationEnd = useCallback(() => setAnimating(false), []);

  const handleShowOnMap = useCallback(id => {
    setHighlight(id); setRoutePath(null); setAnimating(false);
    setFromRoom(null); setToRoom(null);
    setView('map');
  }, []);

  const handleFloor = f => { setActiveFloor(f); handleClear(); };

  return (
    <div className={styles.appRoot}>
      <Header
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen(o => !o)}
        activeView={view}
        onNavigate={navigate}
        activeFloor={activeFloor}
        onFloorChange={handleFloor}
      />

      <BurgerMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigate}
        activeView={view}
      />

      <div className={styles.body}>
        {/* ── MAP VIEW ─────────────────────────────────────────────────── */}
        {view === 'map' && (
          <div className={styles.mapLayout}>
            <div className={styles.mapArea}>
              <ZoomControls
                onZoomIn={() => setZoom(z => Math.min(z + 0.2, 3))}
                onZoomOut={() => setZoom(z => Math.max(z - 0.2, 0.4))}
                onReset={() => setZoom(1)}
              />
              <FloorMap
                fromRoom={fromRoom} toRoom={toRoom}
                highlightRoom={highlightRoom}
                routePath={routePath} animating={animating}
                onAnimationEnd={handleAnimationEnd} zoom={zoom}
              />
            </div>
            <RoutePanel
              fromRoom={fromRoom} toRoom={toRoom}
              onFromChange={id => { setFromRoom(id); setRoutePath(null); setAnimating(false); }}
              onToChange={id => { setToRoom(id); setRoutePath(null); setAnimating(false); }}
              onRoute={handleRoute} onClear={handleClear} animating={animating}
            />
          </div>
        )}

        {/* ── INFO VIEW ────────────────────────────────────────────────── */}
        {view === 'info' && (
          <div className={styles.singleView}>
            <InfoView onShowOnMap={handleShowOnMap} />
          </div>
        )}

        {/* ── VERHALEN VIEW ────────────────────────────────────────────── */}
        {view === 'verhalen' && (
          <div className={styles.singleView}>
            <VerhalenView />
          </div>
        )}

        {/* ── ACTIVITEITEN VIEW ────────────────────────────────────────── */}
        {view === 'activiteiten' && (
          <div className={styles.singleView}>
            <ActiviteitenView />
          </div>
        )}

        {/* ── CONTACT VIEW ─────────────────────────────────────────────── */}
        {view === 'contact' && (
          <div className={styles.singleView}>
            <div className={styles.contactWrap}>
              <h2 className={styles.contactTitle}>Contact met MA</h2>
              <p className={styles.contactSub}>Neem contact op met Mediacollege Amsterdam</p>
              <div className={styles.contactCard}>
                <p>📍 Isolatorweg 36, Amsterdam</p>
                <p>📞 020 - 521 60 00</p>
                <p>✉️ info@mediacollege.nl</p>
                <p>🌐 www.mediacollege.nl</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
