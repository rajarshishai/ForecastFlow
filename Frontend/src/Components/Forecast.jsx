import React from 'react';
import { motion } from 'framer-motion';
import WeatherIcon from './WeatherIcon';
import windIcon from '../Images/nature.png';

const Forecast = ({ dailyForecast }) => {
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  if (!dailyForecast || dailyForecast.length === 0) return null;

  // Accent colors cycling for each day card
  const accents = ['#00f5d4', '#4cc9f0', '#7209b7', '#f72585', '#ffd166', '#06d6a0', '#4cc9f0'];

  return (
    <div style={{ fontFamily: "'Syne', sans-serif", width: '100%' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@300;400&display=swap');`}</style>

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '1rem',
        }}
      >
        <div style={{ width: '3px', height: '18px', background: 'linear-gradient(180deg, #00f5d4, #4cc9f0)', borderRadius: '99px' }} />
        <span style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: '0.65rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#4a7c7b',
        }}>
          7-Day Outlook
        </span>
      </motion.div>

      {/* Cards row */}
      <div style={{
        display: 'flex',
        gap: '10px',
        overflowX: 'auto',
        paddingBottom: '4px',
        scrollbarWidth: 'none',
      }}>
        {dailyForecast.map((day, index) => {
          const accent = accents[index % accents.length];
          const isToday = index === 0;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.07, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                flex: '0 0 auto',
                minWidth: '88px',
                background: isToday
                  ? `linear-gradient(160deg, ${accent}18, rgba(0,0,0,0.25))`
                  : 'rgba(255,255,255,0.025)',
                border: `1px solid ${isToday ? accent + '44' : 'rgba(255,255,255,0.06)'}`,
                borderRadius: '20px',
                padding: '1rem 0.75rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                backdropFilter: 'blur(12px)',
              }}
            >
              {/* Top glow line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: index * 0.07 + 0.3, duration: 0.4 }}
                style={{
                  position: 'absolute', top: 0, left: '15%', right: '15%',
                  height: '2px',
                  background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
                  borderRadius: '99px',
                  transformOrigin: 'left',
                }}
              />

              {/* "Today" badge */}
              {isToday && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: accent,
                    color: '#001219',
                    fontFamily: "'DM Mono', monospace",
                    fontSize: '0.45rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '2px 5px',
                    borderRadius: '4px',
                  }}
                >
                  Now
                </motion.div>
              )}

              {/* Day label */}
              <span style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '0.6rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: isToday ? accent : '#4a7c7b',
                fontWeight: isToday ? 700 : 400,
              }}>
                {dayLabels[new Date(day.date).getDay()]}
              </span>

              {/* Weather icon */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 3.5 + index * 0.3, ease: 'easeInOut' }}
                style={{ filter: `drop-shadow(0 0 6px ${accent}66)` }}
              >
                <WeatherIcon weatherCode={day.weatherCode} size="text-2xl" />
              </motion.div>

              {/* Temps */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
                <span style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: '1.1rem',
                  color: '#e0fbfc',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                }}>
                  {Math.round(day.highTemp)}°
                </span>
                <span style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '0.7rem',
                  color: '#4a7c7b',
                }}>
                  {Math.round(day.lowTemp)}°
                </span>
              </div>

              {/* Divider */}
              <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.06)' }} />

              {/* Rain chance */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                <svg width="10" height="10" viewBox="0 0 20 20" fill="#4cc9f0">
                  <path d="M10 2L4 10h3v8h6v-8h3L10 2z" />
                </svg>
                <span style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '0.65rem',
                  color: '#4cc9f0',
                }}>
                  {Math.round(day.precipitationProbability)}%
                </span>
              </div>

              {/* Wind */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                <motion.img
                  src={windIcon}
                  alt="wind"
                  animate={{ rotate: [0, 15, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2 + index * 0.2, ease: 'easeInOut' }}
                  style={{ width: '12px', height: '12px', objectFit: 'contain', filter: `drop-shadow(0 0 4px ${accent}88)` }}
                />
                <span style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '0.6rem',
                  color: '#7ecec4',
                }}>
                  {Math.round(day.windSpeed)}<span style={{ color: '#4a7c7b', fontSize: '0.5rem' }}> km/h</span>
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Forecast;