import React from 'react';
import vitSeal from '../assets/vit-seal.png';

const footerLinks = {
  'Quick Links': ['Home', 'About VIT', 'Academics', 'Admissions', 'Research', 'Alumni'],
  'Campuses': ['Vellore Campus', 'Chennai Campus', 'Bhopal Campus', 'Amaravati Campus', 'VIT-AP'],
  'Students': ['VTOP Portal', 'Academic Calendar', 'Examination', 'Library', 'Hostels', 'Scholarships'],
  'Connect': ['Contact Us', 'Careers at VIT', 'Media & Press', 'Grievance', 'RTI', 'IQAC'],
};

export default function Footer() {
  return (
    <footer id="footer" style={{ background: '#050d1f' }}>
      {/* CTA Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, var(--vit-blue) 0%, #1a56db 100%)',
          padding: '48px 0',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-50%',
            right: '-10%',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.04)',
          }}
        />
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '24px',
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                  fontWeight: 700,
                  color: 'white',
                  marginBottom: '8px',
                }}
              >
                Ready to Begin Your VIT Journey?
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem' }}>
                Applications for 2025–26 are now open. VITEEE Registration deadline: March 31
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href="#" className="btn-gold">
                Apply via VITEEE
              </a>
              <a href="#" className="btn-secondary">
                Download Brochure
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div style={{ padding: '64px 0 32px' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '40px',
              marginBottom: '48px',
            }}
          >
            {/* Brand column */}
            <div style={{ gridColumn: 'span 1' }}>
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}
              >
                <img
                  src={vitSeal}
                  alt="VIT Seal"
                  style={{
                    width: '48px',
                    height: '48px',
                    objectFit: 'contain',
                    filter: 'brightness(1.1)',
                  }}
                />
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: 'white',
                  }}
                >
                  VIT University
                </div>
              </div>
              <p
                style={{
                  fontSize: '0.83rem',
                  color: 'rgba(255,255,255,0.45)',
                  lineHeight: 1.7,
                  marginBottom: '20px',
                }}
              >
                Deemed to be University under section 3 of UGC Act 1956
              </p>

              {/* NAAC Badge */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'rgba(200,168,75,0.1)',
                  border: '1px solid rgba(200,168,75,0.3)',
                  borderRadius: '6px',
                  padding: '8px 12px',
                  marginBottom: '20px',
                }}
              >
                <span style={{ fontSize: '1rem' }}>🏅</span>
                <div>
                  <div
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--vit-gold)',
                    }}
                  >
                    NAAC A++ Grade
                  </div>
                  <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)' }}>
                    Accredited
                  </div>
                </div>
              </div>

              {/* Social icons */}
              <div style={{ display: 'flex', gap: '10px' }}>
                {['📘', '🐦', '📸', '▶️', '💼'].map((icon, i) => (
                  <a
                    key={i}
                    href="#"
                    style={{
                      width: '34px',
                      height: '34px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(255,255,255,0.07)',
                      borderRadius: '6px',
                      fontSize: '0.9rem',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(200,168,75,0.2)';
                      e.currentTarget.style.transform = 'translateY(-3px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.07)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    color: 'var(--vit-gold)',
                    marginBottom: '16px',
                  }}
                >
                  {title}
                </h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        style={{
                          fontSize: '0.85rem',
                          color: 'rgba(255,255,255,0.5)',
                          transition: 'all 0.2s',
                          display: 'inline-block',
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.color = 'var(--vit-white)';
                          e.target.style.paddingLeft = '4px';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.color = 'rgba(255,255,255,0.5)';
                          e.target.style.paddingLeft = '0';
                        }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact info row */}
          <div
            style={{
              display: 'flex',
              gap: '32px',
              flexWrap: 'wrap',
              padding: '24px 0',
              borderTop: '1px solid rgba(255,255,255,0.07)',
              borderBottom: '1px solid rgba(255,255,255,0.07)',
              marginBottom: '24px',
            }}
          >
            {[
              { icon: '📍', text: 'VIT University, Vellore - 632014, Tamil Nadu, India' },
              { icon: '📞', text: '+91-416-220-2020' },
              { icon: '✉️', text: 'info@vit.ac.in' },
              { icon: '🌐', text: 'www.vit.ac.in' },
            ].map((item) => (
              <div
                key={item.text}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.83rem',
                  color: 'rgba(255,255,255,0.5)',
                }}
              >
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          {/* Copyright */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <p
              style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)' }}
            >
              © {new Date().getFullYear()} VIT University. All Rights Reserved.
            </p>
            <div style={{ display: 'flex', gap: '20px' }}>
              {['Privacy Policy', 'Terms of Use', 'Sitemap'].map((item) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    fontSize: '0.78rem',
                    color: 'rgba(255,255,255,0.3)',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = 'rgba(255,255,255,0.7)')}
                  onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.3)')}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}