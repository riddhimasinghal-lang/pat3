import React from 'react';

const newsItems = [
  {
    category: 'Rankings',
    date: 'March 15, 2025',
    title: 'VIT Retains #4 Position in NIRF University Rankings 2025',
    excerpt:
      'VIT University has once again been recognized among Indias top universities by the National Institutional Ranking Framework.',
    color: 'var(--vit-blue)',
    icon: '🏆',
  },
  {
    category: 'Research',
    date: 'February 28, 2025',
    title: 'VIT Researchers Develop AI-Powered Cancer Detection Tool',
    excerpt:
      'A breakthrough AI model developed at VITs Centre for Health Informatics achieves 97.3% accuracy in early-stage cancer diagnosis.',
    color: '#065f46',
    icon: '🔬',
  },
  {
    category: 'Placements',
    date: 'February 10, 2025',
    title: '100% Placement for Eligible B.Tech Students in 2024-25',
    excerpt:
      'VIT records its highest-ever campus placement season with 520+ companies visiting and 8,000+ offers extended.',
    color: '#92400e',
    icon: '💼',
  },
  {
    category: 'International',
    date: 'January 22, 2025',
    title: 'VIT Signs MoU with MIT for Joint Research Programmes',
    excerpt:
      'A landmark agreement enables student and faculty exchange, joint publications, and collaborative research in AI and Robotics.',
    color: '#581c87',
    icon: '🌍',
  },
];

export default function News() {
  return (
    <section
      id="news"
      style={{
        padding: 'clamp(60px, 8vw, 100px) 0',
        background: 'var(--vit-dark)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 10% 80%, rgba(200,168,75,0.06) 0%, transparent 50%),
            radial-gradient(circle at 90% 20%, rgba(0,48,135,0.3) 0%, transparent 50%)
          `,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '40px',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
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
              Latest Updates
            </div>
            <h2
              className="section-title"
              style={{ color: 'var(--vit-white)' }}
            >
              News & Announcements
            </h2>
          </div>
          <a
            href="#"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 20px',
              border: '2px solid rgba(255,255,255,0.2)',
              borderRadius: '4px',
              color: 'rgba(255,255,255,0.7)',
              fontSize: '0.85rem',
              fontWeight: 600,
              transition: 'all 0.2s',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--vit-gold)';
              e.currentTarget.style.color = 'var(--vit-gold)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
              e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
            }}
          >
            All News →
          </a>
        </div>

        {/* News grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {newsItems.map((item, i) => (
            <article
              key={item.title}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '12px',
                padding: '24px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                animation: `fadeInUp 0.5s ease ${i * 0.1}s both`,
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.borderColor = `${item.color}40`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
              }}
            >
              {/* Top accent line */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: item.color,
                }}
              />

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '16px',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 10px',
                    background: `${item.color}20`,
                    color: item.color === 'var(--vit-blue)' ? '#93c5fd' : '#86efac',
                    borderRadius: '100px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.5px',
                  }}
                >
                  {item.icon} {item.category}
                </span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    color: 'rgba(255,255,255,0.4)',
                  }}
                >
                  {item.date}
                </span>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.02rem',
                  fontWeight: 700,
                  color: 'var(--vit-white)',
                  lineHeight: 1.4,
                  marginBottom: '10px',
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: '0.85rem',
                  color: 'rgba(255,255,255,0.55)',
                  lineHeight: 1.6,
                }}
              >
                {item.excerpt}
              </p>
              <div
                style={{
                  marginTop: '16px',
                  fontSize: '0.83rem',
                  color: 'var(--vit-gold)',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                Read More →
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}