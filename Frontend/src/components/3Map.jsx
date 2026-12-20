// src/components/Slide3Maps.jsx
import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import 'leaflet/dist/leaflet.css';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5000';

const getAQIColor = (aqi) => {
  if (aqi <= 50) return '#00e400';
  if (aqi <= 100) return '#ffff00';
  if (aqi <= 150) return '#ff7e00';
  if (aqi <= 200) return '#ff0000';
  if (aqi <= 300) return '#7e0023';
  return '#7e0023';
};

export default function Slide3Maps() {
  const { ref: sectionRef, inView } = useInView({ threshold: 0.2 });

  const mapAQIRef = useRef(null);
  const mapClimateRef = useRef(null);

  const [aqiData, setAqiData] = useState({
    badge: 'AQI: —',
    badgeColor: 'var(--accent)',
    pm25: '—',
    pm10: '—',
    no2: '—',
    // co: '—',
  });

  const [weatherData, setWeatherData] = useState({
    temp: '—',
    feels: '—',
    humid: '—',
    wind: '—',
    cond: '—',
  });

  const [location, setLocation] = useState('Detecting location…');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!inView) return;

    let cancelled = false;
    let aqiMap = null;
    let climateMap = null;

    const initializeMaps = async (lat, lon) => {
      try {
        const L = await import('leaflet');

        if (cancelled) return;

        setLocation(`📍 ${lat.toFixed(3)}, ${lon.toFixed(3)}`);
        console.log("Your device coordinates:", lat, lon);
        // Initialize AQI map
        aqiMap = L.map(mapAQIRef.current, {
          zoomControl: true,
          attributionControl: false,
        }).setView([lat, lon], 10);

        L.tileLayer(
          'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
          { maxZoom: 18 }
        ).addTo(aqiMap);

        // Initialize weather map
        climateMap = L.map(mapClimateRef.current, {
          zoomControl: true,
          attributionControl: false,
        }).setView([lat, lon], 10);

        L.tileLayer(
          'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
          { maxZoom: 18 }
        ).addTo(climateMap);

        // Get both API results through Flask
        const response = await fetch(
          `${API_BASE_URL}/api/map-data?lat=${lat}&lon=${lon}`
        );

        if (!response.ok) {
          throw new Error(`Backend API error (${response.status})`);
        }

        const data = await response.json();
        console.log("AQI station coordinates:", data.coordinates);
        if (cancelled) return;

        // AQI data
        const aqi = Number(data.aqi);
        const pollutants = data.air_quality || {};
        const aqiColor = getAQIColor(aqi);

        setAqiData({
          badge: `AQI: ${data.aqi ?? '—'}`,
          badgeColor: aqiColor,
          pm25: `${pollutants.pm25?.v ?? '—'} µg/m³`,
          pm10: `${pollutants.pm10?.v ?? '—'} µg/m³`,
          no2: `${pollutants.no2?.v ?? '—'} µg/m³`,
          // co: `${pollutants.co?.v ?? '—'}`,
        });

        const aqiIcon = L.divIcon({
          className: '',
          html: `<div style="
            background:${aqiColor};
            width:18px;
            height:18px;
            border-radius:50%;
            border:2px solid white;
            box-shadow:0 0 12px ${aqiColor};
          "></div>`,
        });

        L.marker([lat, lon], { icon: aqiIcon })
          .addTo(aqiMap)
          .bindPopup(`<b>Live AQI: ${data.aqi ?? 'Unavailable'}</b>`);

        // Weather data
        const weather = data.weather || {};

        setWeatherData({
          temp: weather.temperature != null
            ? `${Number(weather.temperature).toFixed(1)}°C`
            : '—',
          feels: weather.feels_like != null
            ? `${Number(weather.feels_like).toFixed(1)}°C`
            : '—',
          humid: weather.humidity != null
            ? `${weather.humidity}%`
            : '—',
          wind: weather.wind_speed != null
            ? `${weather.wind_speed} m/s`
            : '—',
          cond: weather.description
            ? weather.description.toUpperCase()
            : '—',
        });

        const temperature = Number(weather.temperature);
        const tempColor = temperature > 35
          ? '#ff4d4d'
          : temperature > 25
            ? '#f5a623'
            : '#00f5a0';

        L.circle([lat, lon], {
          radius: 12000,
          color: tempColor,
          fillColor: tempColor,
          fillOpacity: 0.12,
          weight: 1,
        }).addTo(climateMap);

        const weatherIcon = L.divIcon({
          className: '',
          html: `<div style="
            background:${tempColor};
            color:#000;
            font-family:monospace;
            font-size:11px;
            padding:3px 6px;
            border-radius:2px;
            font-weight:700;
          ">${weather.temperature ?? '—'}°C</div>`,
        });

        L.marker([lat, lon], { icon: weatherIcon })
          .addTo(climateMap)
          .bindPopup(`Temperature: ${weather.temperature ?? '—'}°C`);

        setLoading(false);
      } catch (err) {
        if (!cancelled) {
          console.error('Map data error:', err);
          setError(err.message || 'Unable to load map data');
          setLoading(false);
        }
      }
    };

    // Get user's location; use Mumbai if permission is unavailable
    // if (navigator.geolocation) {
    //   navigator.geolocation.getCurrentPosition(
    //     (position) => {
    //       if (!cancelled) {
    //         initializeMaps(
    //           position.coords.latitude,
    //           position.coords.longitude
    //         );
    //       }
    //     },
    //     () => {
    //       if (!cancelled) initializeMaps(19.076, 72.877);
    //     },
    //     { enableHighAccuracy: true, timeout: 10000 }
    //   );
    // } else {
    //   initializeMaps(19.076, 72.877);
    // }
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log("YOUR CURRENT LOCATION:", {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy
          });

          if (!cancelled) {
            initializeMaps(
              position.coords.latitude,
              position.coords.longitude
            );
          }
        },
        (err) => {
          console.error("LOCATION ERROR:", err.code, err.message);

          if (!cancelled) {
            setError(`Location error: ${err.message}`);
            initializeMaps(19.076, 72.877);
          }
        },
        {
          enableHighAccuracy: true,
          timeout: 30000,
          maximumAge: 0
        }
      );
    } else {
      setError("Geolocation is not supported by this browser.");
      initializeMaps(19.076, 72.877);
    }

    return () => {
      cancelled = true;
      if (aqiMap) aqiMap.remove();
      if (climateMap) climateMap.remove();
    };
  }, [inView]);

  const StatChip = ({ label, value, color }) => (
    <div>
      <span style={{
        fontFamily: 'var(--mono)',
        fontSize: '.5rem',
        color: 'var(--muted)',
      }}>
        {label}{' '}
      </span>
      <span style={{
        fontFamily: 'var(--mono)',
        fontSize: '.65rem',
        color,
      }}>
        {value}
      </span>
    </div>
  );

  return (
    <section id="slide-3" ref={sectionRef} style={styles.slide}>
      <div style={styles.grid} />

      <div style={{
        ...styles.inner,
        height: '88vh',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        padding: '1rem 0',
      }}>

        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}>
          <div>
            <h2 style={{
              ...styles.displayTitle,
              fontSize: 'clamp(2.5rem,4.5vw,5rem)',
            }}>
              LIVE <span style={{ color: 'var(--accent4)' }}>MAP</span> INTELLIGENCE
            </h2>
          </div>

          <div style={{
            display: 'flex',
            gap: '1rem',
            alignItems: 'center',
          }}>
            <div style={styles.pill}>
              <span style={styles.dot} />
              REAL-TIME
            </div>
            <div style={{
              fontFamily: 'var(--mono)',
              fontSize: '.58rem',
              color: 'var(--muted2)',
            }}>
              {location}
            </div>
          </div>
        </div>

        {/* Two maps */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1.2rem',
          flex: 1,
          minHeight: 0,
        }}>

          {/* AQI map */}
          <div style={styles.mapCard}>
            <div style={styles.mapPanelAccent} />

            <div style={styles.mapHeader}>
              <span style={{
                ...styles.eyebrow,
                marginBottom: 0,
                color: 'var(--accent)',
              }}>
                ◈ Current AQI Layer
              </span>

              <span style={{
                ...styles.badge,
                borderColor: aqiData.badgeColor,
                color: aqiData.badgeColor,
              }}>
                {aqiData.badge}
              </span>
            </div>

            <div ref={mapAQIRef} style={{ flex: 1, minHeight: 0 }} />

            <div style={styles.mapFooter}>
              <StatChip label="PM2.5" value={aqiData.pm25} color="var(--accent2)" />
              <StatChip label="PM10" value={aqiData.pm10} color="var(--accent3)" />
              <StatChip label="NO₂" value={aqiData.no2} color="var(--accent4)" />
              {/* <StatChip label="CO" value={aqiData.co} color="var(--accent)" /> */}
            </div>
          </div>

          {/* Climate map */}
          <div style={styles.mapCard}>
            <div style={{
              ...styles.mapPanelAccent,
              background: 'linear-gradient(90deg,var(--accent3),transparent)',
            }} />

            <div style={styles.mapHeader}>
              <span style={{
                ...styles.eyebrow,
                marginBottom: 0,
                color: 'var(--accent3)',
              }}>
                ◈ Climate & Temperature
              </span>

              <span style={{
                ...styles.badge,
                borderColor: 'var(--accent3)',
                color: 'var(--accent3)',
              }}>
                {weatherData.temp}
              </span>
            </div>

            <div ref={mapClimateRef} style={{ flex: 1, minHeight: 0 }} />

            <div style={styles.mapFooter}>
              <StatChip label="FEELS" value={weatherData.feels} color="var(--accent3)" />
              <StatChip label="HUMID" value={weatherData.humid} color="var(--accent4)" />
              <StatChip label="WIND" value={weatherData.wind} color="var(--accent)" />
              <StatChip label="COND" value={weatherData.cond} color="var(--text)" />
            </div>
          </div>
        </div>

        {loading && (
          <div style={styles.notice}>
            Loading live AQI and weather data...
          </div>
        )}

        {error && (
          <div style={{ ...styles.notice, color: '#ff7777' }}>
            ⚠ {error}
          </div>
        )}
      </div>

      <div style={styles.scrollHint}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
        SCROLL
      </div>

      <style>{`
        @keyframes hintBob {
          0%,100% { opacity:.35; transform:translateX(-50%) translateY(0) }
          50% { opacity:.9; transform:translateX(-50%) translateY(7px) }
        }
        @keyframes blink {
          0%,100% { opacity:1 }
          50% { opacity:.12 }
        }
      `}</style>
    </section>
  );
}

const styles = {
  slide: {
    height: '100vh',
    scrollSnapAlign: 'start',
    scrollSnapStop: 'always',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    background: 'radial-gradient(ellipse 60% 50% at 85% 20%, #0a1a2a 0%, #060d0f 65%)',
  },

  grid: {
    position: 'absolute',
    inset: 0,
    backgroundImage: 'linear-gradient(rgba(0,245,160,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(0,245,160,.08) 1px,transparent 1px)',
    backgroundSize: '64px 64px',
    pointerEvents: 'none',
    zIndex: 0,
  },

  inner: {
    position: 'relative',
    zIndex: 1,
    width: 'min(1240px,94vw)',
  },

  eyebrow: {
    fontFamily: 'var(--mono)',
    fontSize: '.58rem',
    color: 'var(--accent)',
    letterSpacing: '.25em',
    textTransform: 'uppercase',
    marginBottom: '.9rem',
  },

  displayTitle: {
    fontFamily: 'var(--display)',
    lineHeight: .9,
    color: 'var(--text)',
  },

  pill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '.4rem',
    fontFamily: 'var(--mono)',
    fontSize: '.52rem',
    color: 'var(--accent)',
    letterSpacing: '.1em',
    textTransform: 'uppercase',
    border: '1px solid rgba(0,245,160,.25)',
    padding: '.3rem .7rem',
  },

  dot: {
    width: 5,
    height: 5,
    borderRadius: '50%',
    background: 'var(--accent)',
    animation: 'blink 1.6s ease-in-out infinite',
    display: 'inline-block',
  },

  mapCard: {
    border: '1px solid rgba(0,245,160,.13)',
    background: 'rgba(0,245,160,.02)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  },

  mapPanelAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '2px',
    background: 'linear-gradient(90deg,var(--accent),transparent)',
    zIndex: 2,
  },

  mapHeader: {
    padding: '.8rem 1rem',
    borderBottom: '1px solid rgba(255,255,255,.06)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexShrink: 0,
  },

  badge: {
    fontFamily: 'var(--mono)',
    fontSize: '.62rem',
    padding: '.25rem .6rem',
    border: '1px solid',
    letterSpacing: '.08em',
  },

  mapFooter: {
    padding: '.6rem 1rem',
    borderTop: '1px solid rgba(255,255,255,.06)',
    display: 'flex',
    gap: '1.5rem',
    flexShrink: 0,
    flexWrap: 'wrap',
  },

  notice: {
    fontFamily: 'var(--mono)',
    fontSize: '.58rem',
    color: 'var(--muted)',
    textAlign: 'center',
    flexShrink: 0,
  },

  scrollHint: {
    position: 'absolute',
    bottom: '1.5rem',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '.35rem',
    fontFamily: 'var(--mono)',
    fontSize: '.48rem',
    color: 'var(--muted)',
    letterSpacing: '.15em',
    textTransform: 'uppercase',
    animation: 'hintBob 2.2s ease-in-out infinite',
  },
};
