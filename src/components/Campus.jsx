import React, { useState } from 'react';
import campusMap from '../assets/campus-map.jpg';
import library from '../assets/library.jpg';
import techTower from '../assets/tech-tower.jpg';

const galleryItems = [
  {
    src: techTower,
    label: 'Technology Tower',
    desc: 'State-of-the-art academic complex housing 25+ departments',
  },
  {
    src: library,
    label: 'Central Library',
    desc: 'One of the largest university libraries in India with 1.5 lakh+ volumes',
  },
  {
    src: campusMap,
    label: 'Campus Overview',
    desc: 'Sprawling 250-acre campus with world-class infrastructure',
  },
];

const facilities = [
  { icon: '🏠', name: 'Hostels', desc: '50+ blocks accommodating 40,000+ students' },
  { icon: '🏊', name: 'Sports Complex', desc: 'Olympic-size pool, tracks, courts & more' },
  { icon: '🍽️', name: 'Cafeteria', desc: '15+ dining facilities with diverse cuisines' },
  { icon: '🏥', name: 'Medical Centre', desc: '24/7 healthcare for students and staff' },
  { icon: '🛒', name: 'Shopping Zone', desc: 'Banks, ATMs, retail stores on campus' },
  { icon: '🚌', name: 'Transport', desc: 'Regular bus services to city & railway station' },
];

export default function Campus() {
  const [activeGallery, setActiveGallery] = useState(0);
  const [lightbox, setLightbox] = useState(null);

  return (
    <section
      id="campus"
      style={{
        padding: 'clamp(60px, 8vw, 100px) 0',
        background: 'var(--vit-white)',
      }}
    >
      <div className="container">
        <div style={{ marginBottom: '48px' }}>
          <div
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '2px',
              color: 'var(--vit-gold)',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            Life at VIT
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            <h2 className="section-title">Campus & Facilities</h2>
            <a href="#" className="btn-primary" style={{ fontSize: '0.85rem' }}>
              Virtual Tour →
            </a>
          </div>
        </div>

        {/* Gallery */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '12px',
            marginBottom: '48px',
          }}
          className="gallery-grid"
        >
          {/* Main large image */}
          <div
            style={{
              position: 'relative',
              borderRadius: '12px',
              overflow: 'hidden',
              cursor: 'zoom-in',
              height: '360px',
            }}
            onClick={() => setLightbox(galleryItems[activeGallery])}
          >
            <img
              src={galleryItems[activeGallery].src}
              alt={galleryItems[activeGallery].label}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.5s ease',
              }}
              onMouseEnter={(e) => (e.target.style.transform = 'scale(1.04)')}
              onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
            />
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background:
                  'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
                padding: '24px',
                color: 'white',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                }}
              >
                {galleryItems[activeGallery].label}
              </div>
              <div style={{ fontSize: '0.83rem', opacity: 0.8, marginTop: '4px' }}>
                {galleryItems[activeGallery].desc}
              </div>
            </div>
            <div
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'rgba(0,0,0,0.4)',
                color: 'white',
                padding: '6px 10px',
                borderRadius: '6px',
                fontSize: '0.75rem',
                backdropFilter: 'blur(4px)',
              }}
            >
              🔍 Click to expand
            </div>
          </div>

          {/* Thumbnail column */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            {galleryItems.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setActiveGallery(idx)}
                style={{
                  borderRadius: '10px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  flex: 1,
                  position: 'relative',
                  border: `3px solid ${
                    activeGallery === idx ? 'var(--vit-gold)' : 'transparent'
                  }`,
                  transition: 'border 0.2s',
                }}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter:
                      activeGallery === idx ? 'none' : 'brightness(0.6)',
                    transition: 'filter 0.3s',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '8px',
                    left: '8px',
                    color: 'white',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textShadow: '0 1px 4px rgba(0,0,0,0.7)',
                  }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Facilities grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
          }}
        >
          {facilities.map((f, i) => (
            <div
              key={f.name}
              style={{
                padding: '24px',
                background: '#f8faff',
                borderRadius: '12px',
                border: '1px solid #e8edf8',
                transition: 'all 0.3s ease',
                animation: `fadeInUp 0.5s ease ${i * 0.08}s both`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                e.currentTarget.style.borderColor = 'var(--vit-blue)';
                e.currentTarget.style.background = '#f0f4ff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = '#e8edf8';
                e.currentTarget.style.background = '#f8faff';
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '12px' }}>
                {f.icon}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  color: 'var(--vit-dark)',
                  marginBottom: '6px',
                }}
              >
                {f.name}
              </div>
              <div
                style={{ fontSize: '0.83rem', color: 'var(--vit-gray)', lineHeight: 1.5 }}
              >
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.9)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'zoom-out',
            padding: '20px',
          }}
          onClick={() => setLightbox(null)}
        >
          <div style={{ maxWidth: '900px', width: '100%', textAlign: 'center' }}>
            <img
              src={lightbox.src}
              alt={lightbox.label}
              style={{
                width: '100%',
                maxHeight: '70vh',
                objectFit: 'contain',
                borderRadius: '8px',
              }}
            />
            <div
              style={{
                color: 'white',
                marginTop: '16px',
                fontFamily: 'var(--font-display)',
                fontSize: '1.2rem',
              }}
            >
              {lightbox.label}
            </div>
            <div
              style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginTop: '6px' }}
            >
              {lightbox.desc}
            </div>
          </div>
          <button
            style={{
              position: 'fixed',
              top: '20px',
              right: '20px',
              background: 'none',
              border: '2px solid rgba(255,255,255,0.3)',
              color: 'white',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              fontSize: '1.2rem',
              cursor: 'pointer',
            }}
          >
            ×
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .gallery-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}