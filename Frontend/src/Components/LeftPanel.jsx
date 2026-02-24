import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WeatherIcon from './WeatherIcon';
import MapRadar from './MapRadar';

const getStatus = (windSpeed) => {
  if (windSpeed > 30) return { text: 'Dangerous', color: '#ff4d6d', glow: '#ff4d6d', width: '100%', ring: '#ff4d6d44' };
  if (windSpeed > 15) return { text: 'Caution', color: '#ffd166', glow: '#ffd166', width: '60%', ring: '#ffd16644' };
  return { text: 'Safe', color: '#06d6a0', glow: '#06d6a0', width: '30%', ring: '#06d6a044' };
};

const LeftPanel = ({ weatherData, location }) => {
  const status = weatherData
    ? getStatus(weatherData.windSpeed)
    : { text: 'Loading…', color: '#4a7c7b', glow: '#4a7c7b', width: '0%', ring: 'transparent' };

  return (
    <div style={{ fontFamily: "'Syne', sans-serif" }} className="h-full flex flex-col">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@300;400&display=swap');`}</style>

      {/* ── HEADER ── */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex justify-between items-center mb-6"
      >
        <h1 style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: '1.3rem',
          letterSpacing: '-0.03em',
        }}>
          <span style={{ color: '#00f5d4' }}>Forecast</span>
          <span style={{ color: '#e0fbfc' }}>Flow</span>
        </h1>

        <div className="flex items-center gap-2">
          {/* Animated live pulse rings */}
          <div style={{ position: 'relative', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div
              animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeOut' }}
              style={{ position: 'absolute', width: '8px', height: '8px', borderRadius: '50%', background: '#06d6a0' }}
            />
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#06d6a0', position: 'relative', zIndex: 1, boxShadow: '0 0 8px #06d6a0' }} />
          </div>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.65rem', color: '#4a7c7b', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Live</span>
        </div>
      </motion.div>

      <div className="grow flex flex-col justify-between gap-4">

        {/* ── CONDITION CARD ── */}
        <AnimatePresence mode="wait">
          {weatherData && (
            <motion.div
              key="condition-card"
              initial={{ opacity: 0, scale: 0.88, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: 'rgba(0,245,212,0.03)',
                border: '1px solid rgba(0,245,212,0.12)',
                borderRadius: '24px',
                padding: '1.5rem',
                position: 'relative',
                overflow: 'hidden',
                backdropFilter: 'blur(16px)',
              }}
            >
              {/* Background radial glow */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse at 50% 0%, rgba(0,245,212,0.07) 0%, transparent 65%)',
                pointerEvents: 'none',
              }} />

              <div className="flex flex-col items-center gap-3 relative">
                {/* Weather icon with orbit ring */}
                <div style={{ position: 'relative', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
                    style={{
                      position: 'absolute', inset: 0,
                      borderRadius: '50%',
                      border: '1px dashed rgba(0,245,212,0.25)',
                    }}
                  />
                  <motion.div
                    animate={{ rotate: [0, 8, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                  >
                    <WeatherIcon
                      weatherCode={weatherData.weatherCode}
                      className="text-5xl"
                      style={{ filter: 'drop-shadow(0 0 14px rgba(0,245,212,0.5))' }}
                    />
                  </motion.div>
                </div>

                {/* Status label */}
                <div style={{ textAlign: 'center' }}>
                  <p style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: '0.65rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#4a7c7b',
                    marginBottom: '4px',
                  }}>
                    Safety Index
                  </p>
                  <motion.span
                    key={status.text}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      fontSize: '1.1rem',
                      color: status.color,
                      letterSpacing: '-0.02em',
                      textShadow: `0 0 16px ${status.glow}88`,
                    }}
                  >
                    {status.text}
                  </motion.span>
                </div>

                {/* Progress bar */}
                <div style={{
                  width: '100%',
                  height: '4px',
                  background: 'rgba(255,255,255,0.06)',
                  borderRadius: '99px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: status.width }}
                    transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      height: '100%',
                      background: `linear-gradient(90deg, ${status.color}99, ${status.color})`,
                      borderRadius: '99px',
                      boxShadow: `0 0 8px ${status.glow}`,
                    }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── MAP SECTION ── */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(76,201,240,0.12)',
            borderRadius: '24px',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            flexGrow: 1,
            overflow: 'hidden',
            backdropFilter: 'blur(16px)',
            position: 'relative',
          }}
        >
          {/* Corner accent */}
          {/* <div style={{
            position: 'absolute', top: 0, left: 0,
            width: '60px', height: '60px',
            background: 'radial-gradient(circle at top left, rgba(76,201,240,0.15), transparent 70%)',
            pointerEvents: 'none',
          }} />

          <p style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: '0.6rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#4a7c7b',
            textAlign: 'center',
            marginBottom: '0.75rem',
          }}>
            ◈ Radar View
          </p>

          <div style={{
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '16px',
            flexGrow: 1,
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.04)',
            position: 'relative',
          }}>
            {weatherData ? (
              <motion.div
                initial={{ opacity: 0, filter: 'saturate(0)' }}
                animate={{ opacity: 1, filter: 'saturate(1)' }}
                transition={{ duration: 1.2 }}
                style={{ height: '100%', width: '100%' }}
              >
                <MapRadar
                  latitude={weatherData.latitude}
                  longitude={weatherData.longitude}
                  locationName={weatherData.locationName}
                />
              </motion.div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '8px' }}>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
                  style={{ width: '28px', height: '28px', borderRadius: '50%', border: '2px solid #00f5d4', borderTopColor: 'transparent' }}
                />
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.6rem', color: '#4a7c7b', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Calibrating…</span>
              </div>
            )}
          </div> */}

          {/* Location tag */}
          {/* <motion.div
            key={location}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              marginTop: '0.75rem',
            }}
          >
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              style={{ fontSize: '0.75rem', color: '#4cc9f0' }}
            >
              ◉
            </motion.span>
            <span style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: '0.8rem',
              fontWeight: 700,
              color: '#c8e6ea',
              letterSpacing: '0.01em',
            }}>
              {location}
            </span>
          </motion.div>
        </motion.div> */} 

      </div>
    </div>
  );
};

export default LeftPanel;