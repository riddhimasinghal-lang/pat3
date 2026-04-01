import React, { useState, useEffect } from 'react';
import techTower from '../assets/tech-tower.jpg';
import library from '../assets/library.jpg';

const slides = [
  {
    image: techTower,
    tag: 'RANKED #1 PRIVATE UNIVERSITY',
    title: 'Shaping the Future Through Innovation',
    subtitle:
      'VIT University — where world-class education meets cutting-edge research. Join 65,000+ students across 4 campuses.',
    cta: 'Explore Programs',
    ctaSecondary: 'Apply for 2025',
  },
  {
    image: library,
    tag: 'NAAC A++ ACCREDITED',
    title: 'A Legacy of Academic Excellence',
    subtitle:
      'Founded in 1984, VIT has grown into one of Indias most prestigious institutions with global partnerships and research centres.',
    cta: 'Our Research',
    ctaSecondary: 'Campus Tour',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      goToNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [current]);

  const goToNext = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) => (c + 1) % slides.length);
      setAnimating(false);
    }, 400);
  };

  const goTo = (idx) => {
    if (idx === current || animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 400);
  };

  const slide = slides[current];

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        height: 'clamp(520px, 85vh, 780px)',
        overflow: 'hidden',
      }}
    >
      {/* Background image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transition: 'opacity 0.5s ease',
          opacity: animating ? 0 : 1,
        }}
      >
        <img
          src={slide.image}
          alt="VIT Campus"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            transform: animating ? 'scale(1.02)' : 'scale(1)',
            transition: 'transform 6s ease',
          }}
        />
        {/* Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(135deg, rgba(0,20,80,0.82) 0%, rgba(0,48,135,0.55) 50%, rgba(0,0,0,0.3) 100%)',
          }}
        />
      </div>

      {/* Decorative diagonal line */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '80px',
          background:
            'linear-gradient(to bottom right, transparent 49%, white 50%)',
        }}
      />

      {/* Gold accent bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '4px',
          height: '100%',
          background: 'var(--vit-gold)',
        }}
      />

      {/* Content */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          paddingBottom: '60px',
        }}
      >
        <div
          style={{
            maxWidth: '680px',
            opacity: animating ? 0 : 1,
            transform: animating ? 'translateY(20px)' : 'translateY(0)',
            transition: 'all 0.5s ease',
          }}
        >
          {/* Tag */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(200,168,75,0.2)',
              border: '1px solid rgba(200,168,75,0.5)',
              borderRadius: '100px',
              padding: '5px 14px',
              marginBottom: '20px',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--vit-gold)',
                display: 'block',
                animation: 'pulse 2s infinite',
              }}
            />
            <span
              style={{
                color: 'var(--vit-gold)',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '1.5px',
                fontFamily: 'var(--font-body)',
              }}
            >
              {slide.tag}
            </span>
          </div>

          {/* Title */}
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
              fontWeight: 900,
              color: 'var(--vit-white)',
              lineHeight: 1.15,
              marginBottom: '18px',
              textShadow: '0 2px 20px rgba(0,0,0,0.3)',
            }}
          >
            {slide.title}
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
              color: 'rgba(255,255,255,0.85)',
              lineHeight: 1.7,
              marginBottom: '36px',
              fontFamily: 'var(--font-body)',
            }}
          >
            {slide.subtitle}
          </p>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <a href="#academics" className="btn-gold">
              {slide.cta} →
            </a>
            <a href="#admissions" className="btn-secondary">
              {slide.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div
        style={{
          position: 'absolute',
          bottom: '90px',
          right: '40px',
          display: 'flex',
          gap: '8px',
          zIndex: 10,
        }}
      >
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx)}
            style={{
              width: idx === current ? '28px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background:
                idx === current ? 'var(--vit-gold)' : 'rgba(255,255,255,0.5)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}