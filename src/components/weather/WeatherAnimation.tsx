'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';

interface Props {
  weatherCode: number;
  isDay: boolean;
}

export function WeatherAnimation({ weatherCode, isDay }: Props) {
  // Определяем тип погоды
  const type = useMemo(() => {
    if (weatherCode === 0) return 'clear';
    if (weatherCode <= 3) return 'clouds';
    if (weatherCode >= 51 && weatherCode <= 67) return 'rain';
    if (weatherCode >= 71 && weatherCode <= 77) return 'snow';
    if (weatherCode >= 80 && weatherCode <= 82) return 'rain';
    if (weatherCode >= 85 && weatherCode <= 86) return 'snow';
    if (weatherCode >= 95) return 'storm';
    if (weatherCode >= 45 && weatherCode <= 48) return 'fog';
    return 'clear';
  }, [weatherCode]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {type === 'clear' && isDay && <SunRays />}
      {type === 'clear' && !isDay && <Stars />}
      {type === 'clouds' && <Clouds />}
      {type === 'rain' && <Rain />}
      {type === 'snow' && <Snow />}
      {type === 'storm' && <Storm />}
      {type === 'fog' && <Fog />}
    </div>
  );
}

/* ===== Дождь ===== */
function Rain() {
  const drops = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 0.5 + Math.random() * 0.5,
      })),
    []
  );

  return (
    <>
      {drops.map((d) => (
        <motion.div
          key={d.id}
          className="absolute w-0.5 h-12 bg-linear-to-b from-transparent via-blue-200/40 to-blue-300/60"
          style={{ left: `${d.left}%`, top: -50 }}
          animate={{ y: '110vh' }}
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </>
  );
}

/* ===== Снег ===== */
function Snow() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 5 + Math.random() * 5,
        size: 4 + Math.random() * 6,
        drift: -30 + Math.random() * 60,
      })),
    []
  );

  return (
    <>
      {flakes.map((f) => (
        <motion.div
          key={f.id}
          className="absolute rounded-full bg-white/80"
          style={{
            left: `${f.left}%`,
            top: -20,
            width: f.size,
            height: f.size,
          }}
          animate={{
            y: '110vh',
            x: [0, f.drift, -f.drift, 0],
          }}
          transition={{
            y: {
              duration: f.duration,
              delay: f.delay,
              repeat: Infinity,
              ease: 'linear',
            },
            x: {
              duration: f.duration / 2,
              delay: f.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        />
      ))}
    </>
  );
}

/* ===== Облака ===== */
function Clouds() {
  const clouds = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        id: i,
        top: 5 + i * 15,
        delay: i * 4,
        duration: 60 + i * 10,
        scale: 0.8 + Math.random() * 0.8,
      })),
    []
  );

  return (
    <>
      {clouds.map((c) => (
        <motion.div
          key={c.id}
          className="absolute text-7xl opacity-30"
          style={{ top: `${c.top}%`, left: '-10%' }}
          animate={{ x: '110vw' }}
          transition={{
            duration: c.duration,
            delay: c.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          ☁️
        </motion.div>
      ))}
    </>
  );
}

/* ===== Звёзды ===== */
function Stars() {
  const stars = useMemo(
    () =>
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        size: 1 + Math.random() * 2,
      })),
    []
  );

  return (
    <>
      {stars.map((s) => (
        <motion.div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
          }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{
            duration: 2 + Math.random() * 2,
            delay: s.delay,
            repeat: Infinity,
          }}
        />
      ))}
    </>
  );
}

/* ===== Солнечные лучи ===== */
function SunRays() {
  return (
    <motion.div
      className="absolute top-10 right-10 w-96 h-96 rounded-full"
      style={{
        background:
          'radial-gradient(circle, rgba(253,224,71,0.3) 0%, transparent 60%)',
      }}
      animate={{
        scale: [1, 1.1, 1],
        opacity: [0.5, 0.8, 0.5],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}

/* ===== Гроза ===== */
function Storm() {
  return (
    <>
      <Rain />
      <motion.div
        className="absolute inset-0 bg-white"
        animate={{ opacity: [0, 0, 0, 0.3, 0, 0.5, 0, 0, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          times: [0, 0.7, 0.72, 0.73, 0.75, 0.76, 0.78, 0.9, 1],
        }}
      />
    </>
  );
}

/* ===== Туман ===== */
function Fog() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute w-[200%] h-32 bg-linear-to-r from-transparent via-white/20 to-transparent blur-2xl"
          style={{ top: `${20 + i * 25}%`, left: '-50%' }}
          animate={{ x: ['-10%', '10%', '-10%'] }}
          transition={{
            duration: 15 + i * 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </>
  );
}