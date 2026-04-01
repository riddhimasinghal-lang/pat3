import React from 'react';
import vitSeal from '../assets/vit-seal.png';

const highlights = [
  { icon: '🏅', text: 'NAAC A++ Accredited Institution' },
  { icon: '📊', text: 'Ranked #4 in NIRF University Rankings' },
  { icon: '🌍', text: '113+ International Collaborations' },
  { icon: '🔬', text: '50+ Research Centres & Labs' },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: 'clamp(60px, 8vw, 100px) 0',
        background: 'var(--vit-white)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '64px',
            alignItems: 'center',
          }}
        >
          {/* Left: Seal + decorative */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            {/* Background circle */}
            <div
              style={{
                position: 'absolute',
                width: '320px',
                height: '320px',
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(0,48,135,0.06) 0%, transparent 70%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                width: '280px',
                height: '280px',
                borderRadius: '50%',
                border: '1px dashed rgba(0,48,135,0.2)',
                animation: 'spin 30s linear infinite',
              }}
            />
            <div
              style={{
                position: 'relative',
                width: '220px',
                height: '220px',
                borderRadius: '50%',
                background:
                  'linear-gradient(135deg, #f0f4ff 0%, #ffffff 100%)',
                boxShadow: '0 20px 60px rgba(0,48,135,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '3px solid rgba(200,168,75,0.3)',
              }}
            >
              <img
                src={vitSeal}
                alt="VIT University Seal"
                style={{
                  width: '170px',
                  height: '170px',
                  objectFit: 'contain',
                }}
              />
            </div>

            {/* Floating badge */}
            <div
              style={{
                position: 'absolute',
                bottom: '-10px',
                right: '10%',
                background: 'var(--vit-blue)',
                color: 'white',
                padding: '10px 20px',
                borderRadius: '8px',
                boxShadow: 'var(--shadow-md)',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: 'var(--vit-gold)',
                }}
              >
                40+
              </div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.5px' }}>
                YEARS OF EXCELLENCE
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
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
              About VIT University
            </div>
            <h2 className="section-title">
              A Vision of Excellence Since 1984
            </h2>
            <p className="section-subtitle">
              Founded by Chancellor Dr. G. Viswanathan, Vellore Institute of
              Technology has grown from a small engineering college into one of
              India's leading research universities, with campuses in Vellore,
              Chennai, Bhopal, and Amaravati.
            </p>
            <p
              style={{
                marginTop: '16px',
                color: 'var(--vit-gray)',
                lineHeight: 1.8,
                fontSize: '0.95rem',
              }}
            >
              Our mission is to provide world-class education that blends
              academic rigour with practical application, preparing graduates to
              excel in a rapidly evolving global landscape. With 113+
              international university collaborations and an emphasis on
              industry-ready skills, VIT stands as a beacon of educational
              innovation.
            </p>

            {/* Highlights grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                marginTop: '32px',
              }}
            >
              {highlights.map((h) => (
                <div
                  key={h.text}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    padding: '12px',
                    background: '#f8faff',
                    borderRadius: '8px',
                    border: '1px solid #e8edf8',
                    transition: 'var(--transition)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#f0f4ff';
                    e.currentTarget.style.borderColor = 'var(--vit-blue)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#f8faff';
                    e.currentTarget.style.borderColor = '#e8edf8';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <span style={{ fontSize: '1.1rem' }}>{h.icon}</span>
                  <span
                    style={{
                      fontSize: '0.83rem',
                      fontWeight: 600,
                      color: '#374151',
                      lineHeight: 1.4,
                    }}
                  >
                    {h.text}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{ display: 'flex', gap: '12px', marginTop: '32px', flexWrap: 'wrap' }}
            >
              <a href="#" className="btn-primary">
                Learn More
              </a>
              <a
                href="#"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '12px 20px',
                  color: 'var(--vit-blue)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  transition: 'gap 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.gap = '10px')}
                onMouseLeave={(e) => (e.currentTarget.style.gap = '6px')}
              >
                Download Prospectus →
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}