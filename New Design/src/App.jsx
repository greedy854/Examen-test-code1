import React, { useState, useCallback, useEffect, useRef } from 'react';
import Header from './components/Header';
import BurgerMenu from './components/BurgerMenu';
import FloorMap from './components/FloorMap';
import RoutePanel from './components/RoutePanel';
import ZoomControls from './components/ZoomControls';
import InfoView from './components/InfoView';
import InfoPanel from './components/InfoPanel';
import VerhalenView from './components/VerhalenView';
import ActiviteitenView from './components/ActiviteitenView';
import { buildRoutePath } from './data/rooms';
import styles from './App.module.css';

export default function App() {
  const [view,          setView]        = useState('map');
  const [menuOpen,      setMenuOpen]    = useState(false);
  const [transitioning, setTrans]       = useState(false);
  const [activeFloor,   setFloor]       = useState(0);
  const [fromRoom,      setFrom]        = useState(null);
  const [toRoom,        setTo]          = useState(null);
  const [routePath,     setPath]        = useState(null);
  const [animating,     setAnimating]   = useState(false);
  const [highlightRoom, setHighlight]   = useState(null);
  const [zoom,          setZoom]        = useState(1);
  const [splashDone,    setSplash]      = useState(false);
  const [searchOpen,    setSearchOpen]  = useState(false);
  const viewRef = useRef(view);

  useEffect(() => { setTimeout(() => setSplash(true), 2600); }, []);

  const navigate = useCallback((v) => {
    if (v === viewRef.current) { setMenuOpen(false); return; }
    setTrans(true);
    setTimeout(() => { viewRef.current = v; setView(v); setTrans(false); }, 250);
    setMenuOpen(false);
  }, []);

  const handleRoute = useCallback(() => {
    if (!fromRoom || !toRoom || fromRoom === toRoom) return;
    setPath(buildRoutePath(fromRoom, toRoom));
    requestAnimationFrame(() => requestAnimationFrame(() => setAnimating(true)));
    setHighlight(null);
  }, [fromRoom, toRoom]);

  const handleClear = useCallback(() => {
    setFrom(null); setTo(null); setPath(null); setAnimating(false); setHighlight(null);
  }, []);

  const handleShowOnMap = useCallback(id => {
    setHighlight(id); setPath(null); setAnimating(false); setFrom(null); setTo(null);
    navigate('map');
  }, [navigate]);

  if (!splashDone) return <Splash />;

  return (
    <div className={styles.root}>
      {/* Animated mesh background */}
      <div className={styles.mesh}>
        <div className={styles.meshBlob1} />
        <div className={styles.meshBlob2} />
        <div className={styles.meshBlob3} />
        <div className={styles.meshGrid} />
      </div>

      <Header menuOpen={menuOpen} onMenuToggle={() => setMenuOpen(o=>!o)}
        activeView={view} onNavigate={navigate}
        activeFloor={activeFloor} onFloorChange={f=>{setFloor(f);handleClear();}}
        onSearchOpen={() => setSearchOpen(true)}
      />

      <BurgerMenu open={menuOpen} onClose={() => setMenuOpen(false)}
        onNavigate={navigate} activeView={view} />

      <div className={`${styles.body} ${transitioning ? styles.exiting : styles.entering}`}>

        {view === 'map' && (
          <div className={styles.mapLayout}>
            {/* Left: map + route panel */}
            <div className={styles.mapColumn}>
              <div className={styles.mapArea}>
                <ZoomControls
                  onZoomIn={() => setZoom(z => Math.min(z+0.25, 3))}
                  onZoomOut={() => setZoom(z => Math.max(z-0.25, 0.4))}
                  onReset={() => setZoom(1)}
                />
                <FloorMap fromRoom={fromRoom} toRoom={toRoom} highlightRoom={highlightRoom}
                  routePath={routePath} animating={animating}
                  onAnimationEnd={() => setAnimating(false)} zoom={zoom} />
              </div>
              <RoutePanel fromRoom={fromRoom} toRoom={toRoom}
                onFromChange={id=>{setFrom(id);setPath(null);setAnimating(false);}}
                onToChange={id=>{setTo(id);setPath(null);setAnimating(false);}}
                onRoute={handleRoute} onClear={handleClear} animating={animating} />
            </div>
            {/* Right: info sidebar */}
            <div className={styles.infoSidebar}>
              <InfoPanel onShowOnMap={handleShowOnMap} />
            </div>
          </div>
        )}

        {view === 'info'         && <div className={styles.page}><InfoView onShowOnMap={handleShowOnMap} /></div>}
        {view === 'verhalen'     && <div className={styles.page}><VerhalenView /></div>}
        {view === 'activiteiten' && <div className={styles.page}><ActiviteitenView /></div>}
        {view === 'contact'      && <div className={styles.page}><ContactView /></div>}
      </div>
    </div>
  );
}

function Splash() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - start) / 2000, 1);
      setProgress(p);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, []);

  return (
    <div style={{position:'fixed',inset:0,background:'#080b0f',display:'flex',flexDirection:'column',
      alignItems:'center',justifyContent:'center',gap:32,zIndex:9999,overflow:'hidden'}}>
      {/* Background blobs */}
      <div style={{position:'absolute',width:500,height:500,borderRadius:'50%',top:'50%',left:'50%',
        transform:'translate(-50%,-50%)',
        background:'radial-gradient(circle, rgba(224,64,251,0.08) 0%, transparent 70%)',
        animation:'float 4s ease-in-out infinite'}} />

      {/* Logo mark */}
      <div style={{position:'relative',width:90,height:90}}>
        {[0,1,2].map(i=>(
          <div key={i} style={{position:'absolute',inset:i*16,borderRadius:'50%',
            border:`1px solid rgba(224,64,251,${0.7-i*0.2})`,
            animation:`pingPulse 2s ${i*0.4}s ease-out infinite`}} />
        ))}
        <div style={{position:'absolute',inset:28,borderRadius:'50%',
          background:'linear-gradient(135deg,#aa00ff,#e040fb)',
          boxShadow:'0 0 40px rgba(224,64,251,0.7)',
          animation:'float 2s ease-in-out infinite'}} />
      </div>

      {/* Title */}
      <div style={{textAlign:'center',animation:'fadeUp 0.6s 0.5s ease both',opacity:0}}>
        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,letterSpacing:6,
          color:'#e040fb',marginBottom:10,textTransform:'uppercase'}}>Mediacollege Amsterdam</div>
        <div style={{fontFamily:"'Outfit',sans-serif",fontSize:28,fontWeight:700,
          background:'linear-gradient(135deg,#fff 0%,#c0a0ff 100%)',
          WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
          Plattegrond
        </div>
      </div>

      {/* Progress bar */}
      <div style={{width:200,animation:'fadeUp 0.6s 0.8s ease both',opacity:0}}>
        <div style={{height:2,background:'rgba(255,255,255,0.06)',borderRadius:1,overflow:'hidden'}}>
          <div style={{height:'100%',width:`${progress*100}%`,borderRadius:1,
            background:'linear-gradient(90deg,#aa00ff,#e040fb,#f580ff)',
            transition:'width 0.05s linear',
            boxShadow:'0 0 12px rgba(224,64,251,0.8)'}} />
        </div>
        <div style={{display:'flex',justifyContent:'space-between',marginTop:8,
          fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(255,255,255,0.25)'}}>
          <span>Kaart laden</span>
          <span>{Math.round(progress*100)}%</span>
        </div>
      </div>
      <style>{`@keyframes pingPulse{0%{transform:scale(1);opacity:.8}100%{transform:scale(2);opacity:0}}`}</style>
    </div>
  );
}

function ContactView() {
  const items = [
    {icon:'📍',k:'Adres',    v:'Isolatorweg 36, Amsterdam'},
    {icon:'📞',k:'Telefoon', v:'020 - 521 60 00'},
    {icon:'✉️',k:'E-mail',   v:'info@mediacollege.nl'},
    {icon:'🌐',k:'Website',  v:'www.mediacollege.nl'},
  ];
  return (
    <div style={{padding:'32px 28px',display:'flex',flexDirection:'column',gap:28,height:'100%',overflowY:'auto'}}>
      <div style={{animation:'fadeUp 0.4s ease both'}}>
        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,letterSpacing:4,
          color:'var(--pink)',marginBottom:8,textTransform:'uppercase'}}>Contact</div>
        <h2 style={{fontSize:26,fontWeight:700,color:'var(--text)'}}>Contact met MA</h2>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:8,maxWidth:420}}>
        {items.map((item,i)=>(
          <div key={i} style={{display:'flex',alignItems:'center',gap:16,
            background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.07)',
            borderRadius:12,padding:'14px 18px',fontSize:14,cursor:'default',
            animation:`fadeUp 0.4s ${0.1+i*0.08}s ease both`,opacity:0,
            transition:'all 0.25s',backdropFilter:'blur(8px)'}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(224,64,251,0.4)';e.currentTarget.style.background='rgba(224,64,251,0.06)';e.currentTarget.style.transform='translateX(6px)';}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,0.07)';e.currentTarget.style.background='rgba(255,255,255,0.03)';e.currentTarget.style.transform='translateX(0)';}}>
            <span style={{fontSize:20,flexShrink:0}}>{item.icon}</span>
            <span style={{color:'var(--text-dim)',minWidth:68,fontSize:12}}>{item.k}</span>
            <span style={{color:'var(--text)',fontWeight:500}}>{item.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
