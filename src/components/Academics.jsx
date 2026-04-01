import React, { useState } from 'react';

const schools = [
  {
    id: 'SET',
    short: 'SET',
    name: 'School of Engineering & Technology',
    programs: ['B.Tech (20+ specializations)', 'M.Tech', 'Ph.D', 'Integrated M.Tech'],
    color: '#003087',
    icon: '⚙️',
  },
  {
    id: 'SCOPE',
    short: 'SCOPE',
    name: 'School of Computer Science & Engineering',
    programs: ['B.Tech CSE', 'B.Tech AI & ML', 'B.Tech Cyber Security', 'MCA', 'M.Tech CSE'],
    color: '#1a56db',
    icon: '💻',
  },
  {
    id: 'SMEC',
    short: 'SMEC',
    name: 'School of Mechanical & Civil Engineering',
    programs: ['B.Tech Mechanical', 'B.Tech Civil', 'B.Tech Automobile', 'M.Tech Structural'],
    color: '#0e7490',
    icon: '🏗️',
  },
  {
    id: 'SAS',
    short: 'SAS',
    name: 'School of Advanced Sciences',
    programs: ['B.Sc', 'M.Sc Physics/Chemistry/Maths', 'Ph.D Sciences', 'Integrated M.Sc'],
    color: '#065f46',
    icon: '🔬',
  },
  {
    id: 'SBM',
    short: 'SBM',
    name: 'School of Business',
    programs: ['MBA', 'BBA', 'M.Com', 'Ph.D Management'],
    color: '#92400e',
    icon: '📈',
  },
  {
    id: 'SSL',
    short: 'SSL',
    name: 'School of Law',
    programs: ['B.A LL.B', 'B.B.A LL.B', 'LL.M', 'Ph.D Law'],
    color: '#581c87',
    icon: '⚖️',
  },
];

export default function Academics() {
  const [active, setActive] = useState('SET');
  const activeSchool = schools.find((s) => s.id === active);

  return (
    <section
      id="academics"
      style={{
        padding: 'clamp(60px, 8vw, 100px) 0',
        background: 'var(--vit-light)',
        position: 'relative',
      }}
    >
      {/* Decorative top border */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'linear-gradient(90deg, var(--vit-blue), var(--vit-gold), var(--vit-blue))',
        }}
      />

      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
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
            Academic Schools
          </div>
          <h2
            className="section-title"
            style={{ margin: '0 auto', display: 'block', textAlign: 'center' }}
          >
            Explore Our Programmes
          </h2>
          <p
            style={{
              color: 'var(--vit-gray)',
              marginTop: '16px',
              fontSize: '1rem',
              maxWidth: '540px',
              margin: '16px auto 0',
            }}
          >
            VIT offers 250+ programmes across 15+ schools, designed to meet the
            demands of tomorrow's industries.
          </p>
        </div>

        {/* School tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            justifyContent: 'center',
            marginBottom: '40px',
          }}
        >
          {schools.map((school) => (
            <button
              key={school.id}
              onClick={() => setActive(school.id)}
              style={{
                padding: '10px 20px',
                borderRadius: '100px',
                border: `2px solid ${
                  active === school.id ? school.color : '#e5e7eb'
                }`,
                background:
                  active === school.id ? school.color : 'var(--vit-white)',
                color: active === school.id ? 'white' : '#6b7280',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                fontFamily: 'var(--font-body)',
              }}
            >
              {school.icon} {school.short}
            </button>
          ))}
        </div>

        {/* Active school card */}
        <div
          style={{
            background: 'var(--vit-white)',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-lg)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            animation: 'fadeInUp 0.4s ease',
            key: active,
          }}
        >
          {/* Left accent panel */}
          <div
            style={{
              background: `linear-gradient(135deg, ${activeSchool.color} 0%, ${activeSchool.color}cc 100%)`,
              padding: '48px 36px',
              color: 'white',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>
                {activeSchool.icon}
              </div>
              <div
                style={{
                  fontSize: '0.7rem',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.6)',
                  marginBottom: '8px',
                }}
              >
                {activeSchool.id}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  lineHeight: 1.3,
                }}
              >
                {activeSchool.name}
              </h3>
            </div>
            <a
              href="#"
              style={{
                marginTop: '32px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 20px',
                border: '2px solid rgba(255,255,255,0.6)',
                borderRadius: '4px',
                color: 'white',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                width: 'fit-content',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              View School →
            </a>
          </div>

          {/* Right: Programs list */}
          <div style={{ padding: '48px 36px' }}>
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '1.5px',
                color: activeSchool.color,
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              Available Programmes
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {activeSchool.programs.map((prog) => (
                <li
                  key={prog}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    background: '#f9fafb',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    color: '#374151',
                    transition: 'all 0.2s',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${activeSchool.color}10`;
                    e.currentTarget.style.color = activeSchool.color;
                    e.currentTarget.style.paddingLeft = '20px';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#f9fafb';
                    e.currentTarget.style.color = '#374151';
                    e.currentTarget.style.paddingLeft = '16px';
                  }}
                >
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: activeSchool.color,
                      flexShrink: 0,
                    }}
                  />
                  {prog}
                </li>
              ))}
            </ul>
            <div
              style={{
                marginTop: '24px',
                padding: '16px',
                background: `${activeSchool.color}08`,
                borderRadius: '8px',
                borderLeft: `3px solid ${activeSchool.color}`,
                fontSize: '0.83rem',
                color: '#6b7280',
              }}
            >
              💡 <strong>Pro Tip:</strong> Apply via VITEEE for B.Tech
              admissions — registration opens in November.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}