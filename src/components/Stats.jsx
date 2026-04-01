import React, { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 65000, suffix: '+', label: 'Students Enrolled', icon: '🎓' },
  { value: 6, suffix: '', label: 'Campuses Worldwide', icon: '🏛️' },
  { value: 24000, suffix: '+', label: 'Alumni Network', icon: '🌐' },
  { value: 4, suffix: '', label: 'NIRF Ranking', icon: '🏆' },
];

function AnimatedCounter({ target, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section
      style={{
        background: 'var(--vit-blue)',
        padding: '56px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background pattern */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(200,168,75,0.08) 0%, transparent 60%),
                            radial-gradient(circle at 80% 50%, rgba(255,255,255,0.04) 0%, transparent 60%)`,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '32px',
            textAlign: 'center',
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                animation: `fadeInUp 0.6s ease ${i * 0.1}s both`,
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '8px' }}>
                {stat.icon}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
                  fontWeight: 900,
                  color: 'var(--vit-gold)',
                  lineHeight: 1,
                  marginBottom: '8px',
                }}
              >
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div
                style={{
                  fontSize: '0.88rem',
                  color: 'rgba(255,255,255,0.75)',
                  fontWeight: 500,
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase',
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}