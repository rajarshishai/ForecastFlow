import { motion } from 'framer-motion';
import weatherImg from '../Images/weather.png';
import windImg from '../Images/wind.png';
import humidityImg from '../Images/humidity.png';

const MainWeatherDisplay = ({ weatherData }) => {
  const {
    temperature,
    highTemp,
    lowTemp,
    windSpeed,
    humidity,
    precipitationProbability,
    weatherCode,
  } = weatherData;

  const weatherCodeMap = {
    200: "Thunderstorm With Light Rain",
    201: "Thunderstorm With Rain",
    202: "Heavy Thunderstorm",
    800: "Clear Sky",
    801: "Few Clouds",
    802: "Scattered Clouds",
  };

  const groupMap = {
    2: "Thunderstorm",
    3: "Drizzle",
    5: "Rain",
    6: "Snow",
    7: "Atmosphere",
    8: "Clouds",
  };

  const getWeatherDescription = (code) => {
    if (!code) return "Unknown";
    return weatherCodeMap[code] || groupMap[Math.floor(code / 100)] || "Unknown";
  };

  const description = getWeatherDescription(weatherCode);

  const stats = [
    { img: weatherImg, val: `${precipitationProbability}%`, label: "Precipitation", color: "#00f5d4" },
    { img: windImg, val: `${Math.round(windSpeed)} km/h`, label: "Wind Speed", color: "#7209b7" },
    { img: humidityImg, val: `${humidity}%`, label: "Humidity", color: "#4cc9f0" },
  ];

  return (
    <div style={{ fontFamily: "'Syne', sans-serif" }} className="w-full">
      {/* Google Font Import via style tag trick */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@300;400&display=swap');`}</style>

      <div className="flex flex-col lg:flex-row w-full gap-8 items-center">

        {/* ── LEFT: Temperature Block ── */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 relative"
        >
          {/* Glowing blob behind temp */}
          <div style={{
            position: 'absolute', top: '-20px', left: '-20px',
            width: '200px', height: '200px',
            background: 'radial-gradient(circle, rgba(0,245,212,0.18) 0%, transparent 70%)',
            filter: 'blur(30px)',
            pointerEvents: 'none',
          }} />

          {/* Temperature */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(5rem, 14vw, 9rem)',
              lineHeight: 1,
              background: 'linear-gradient(135deg, #e0fbfc 30%, #00f5d4 80%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.04em',
            }}
          >
            {Math.round(temperature)}°
          </motion.div>

          {/* High / Low */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.85rem', color: '#7ecec4', letterSpacing: '0.12em' }}
            className="mt-2 flex gap-4"
          >
            <span style={{ color: '#ff6b6b' }}>↑ {Math.round(highTemp)}°</span>
            <span style={{ color: '#4cc9f0' }}>↓ {Math.round(lowTemp)}°</span>
          </motion.div>

          {/* Description */}
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: 'clamp(1.4rem, 4vw, 2.4rem)',
              color: '#e0fbfc',
              marginTop: '0.75rem',
              letterSpacing: '-0.02em',
            }}
          >
            {description}
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.75rem', color: '#4a7c7b', marginTop: '0.4rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}
          >
            Current condition — {description.toLowerCase()}
          </motion.p>
        </motion.div>

        {/* ── RIGHT: Stat Cards ── */}
        <div className="flex-1 flex flex-col sm:flex-row gap-4 w-full">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                flex: 1,
                background: 'rgba(255,255,255,0.03)',
                border: `1px solid ${item.color}33`,
                borderRadius: '20px',
                padding: '1.5rem 1rem',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                backdropFilter: 'blur(12px)',
              }}
            >
              {/* Corner glow */}
              <div style={{
                position: 'absolute', top: 0, right: 0,
                width: '80px', height: '80px',
                background: `radial-gradient(circle at top right, ${item.color}22, transparent 70%)`,
                pointerEvents: 'none',
              }} />

              {/* Top accent line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5 + index * 0.15, duration: 0.5 }}
                style={{
                  position: 'absolute', top: 0, left: 0, right: 0,
                  height: '2px',
                  background: `linear-gradient(90deg, transparent, ${item.color}, transparent)`,
                  transformOrigin: 'left',
                }}
              />

              <div className="flex flex-col items-center gap-2">
                <motion.img
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: index * 0.6 }}
                  src={item.img}
                  alt={item.label}
                  style={{ height: '56px', width: '56px', objectFit: 'contain', filter: `drop-shadow(0 0 8px ${item.color}88)` }}
                />

                <span style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: '1.6rem',
                  color: item.color,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                }}>
                  {item.val}
                </span>

                <p style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '0.65rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  color: '#4a7c7b',
                  fontWeight: 400,
                }}>
                  {item.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default MainWeatherDisplay;