import React, { useState, useEffect } from 'react';
import vitSeal from '../assets/vit-seal.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    {
      label: 'About',
      href: '#about',
      dropdown: ['Overview', 'Leadership', 'Rankings', 'Accreditations'],
    },
    {
      label: 'Academics',
      href: '#academics',
      dropdown: ['Undergraduate', 'Postgraduate', 'PhD Programs', 'Online Degrees'],
    },
    {
      label: 'Research',
      href: '#research',
      dropdown: ['Research Centres', 'Publications', 'Patents', 'Collaborations'],
    },
    {
      label: 'Campus Life',
      href: '#campus',
      dropdown: ['Hostels', 'Sports', 'Clubs & Societies', 'Events'],
    },
    {
      label: 'Admissions',
      href: '#admissions',
      dropdown: ['VITEEE', 'International', 'Fee Structure', 'Scholarships'],
    },
    { label: 'Contact', href: '#contact', dropdown: null },
  ];

  const styles = {
    topBar: {
      backgroundColor: '#0a0f2e',
      color: '#c8a84b',
      fontSize: '0.78rem',
      padding: '6px 0',
      fontFamily: "'Source Sans 3', sans-serif",
    },
    topBarInner: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '6px',
    },
    topBarLeft: {
      display: 'flex',
      gap: '20px',
      alignItems: 'center',
    },
    topBarRight: {
      display: 'flex',
      gap: '16px',
      alignItems: 'center',
    },
    topBarLink: {
      color: 'rgba(255,255,255,0.75)',
      cursor: 'pointer',
      transition: 'color 0.2s',
      fontSize: '0.78rem',
    },
    navbar: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
      fontFamily: "'Source Sans 3', sans-serif",
    },
    navbarScrolled: {
      boxShadow: '0 4px 24px rgba(0,48,135,0.18)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
    },
    mainNav: {
      backgroundColor: '#003087',
      padding: '0',
    },
    mainNavInner: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '68px',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      textDecoration: 'none',
      cursor: 'pointer',
    },
    logoImg: {
      width: '46px',
      height: '46px',
      objectFit: 'contain',
      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
    },
    logoText: {
      display: 'flex',
      flexDirection: 'column',
      lineHeight: 1.15,
    },
    logoTitle: {
      color: '#ffffff',
      fontFamily: "'Playfair Display', Georgia, serif",
      fontSize: '1.18rem',
      fontWeight: '700',
      letterSpacing: '0.5px',
    },
    logoSub: {
      color: '#c8a84b',
      fontSize: '0.68rem',
      fontWeight: '600',
      letterSpacing: '2px',
      textTransform: 'uppercase',
    },
    navLinks: {
      display: 'flex',
      alignItems: 'center',
      gap: '0',
      height: '100%',
    },
    navItem: {
      position: 'relative',
      height: '68px',
      display: 'flex',
      alignItems: 'center',
    },
    navLink: {
      display: 'flex',
      alignItems: 'center',
      gap: '5px',
      padding: '0 16px',
      height: '100%',
      color: 'rgba(255,255,255,0.88)',
      fontSize: '0.9rem',
      fontWeight: '600',
      letterSpacing: '0.3px',
      cursor: 'pointer',
      transition: 'color 0.2s',
      whiteSpace: 'nowrap',
      position: 'relative',
      border: 'none',
      background: 'none',
    },
    navLinkActive: {
      color: '#c8a84b',
    },
    navLinkUnderline: {
      position: 'absolute',
      bottom: 0,
      left: '16px',
      right: '16px',
      height: '3px',
      background: '#c8a84b',
      borderRadius: '2px 2px 0 0',
    },
    chevron: {
      width: '12px',
      height: '12px',
      transition: 'transform 0.2s',
    },
    dropdown: {
      position: 'absolute',
      top: '68px',
      left: '0',
      minWidth: '200px',
      backgroundColor: '#fff',
      boxShadow: '0 8px 32px rgba(0,48,135,0.18)',
      borderTop: '3px solid #c8a84b',
      borderRadius: '0 0 8px 8px',
      overflow: 'hidden',
      animation: 'dropdownFade 0.2s ease forwards',
      zIndex: 999,
    },
    dropdownItem: {
      display: 'block',
      padding: '11px 20px',
      color: '#1f2937',
      fontSize: '0.88rem',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s',
      borderLeft: '3px solid transparent',
    },
    navRight: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    applyBtn: {
      padding: '9px 22px',
      background: '#c8a84b',
      color: '#0a0f2e',
      fontWeight: '700',
      fontSize: '0.88rem',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      transition: 'all 0.25s',
      letterSpacing: '0.3px',
    },
    portalBtn: {
      padding: '9px 18px',
      background: 'transparent',
      color: '#fff',
      fontWeight: '600',
      fontSize: '0.88rem',
      border: '2px solid rgba(255,255,255,0.5)',
      borderRadius: '4px',
      cursor: 'pointer',
      transition: 'all 0.25s',
    },
    hamburger: {
      display: 'none',
      flexDirection: 'column',
      gap: '5px',
      cursor: 'pointer',
      padding: '8px',
      background: 'none',
      border: 'none',
    },
    bar: {
      width: '24px',
      height: '2px',
      background: '#fff',
      borderRadius: '2px',
      transition: 'all 0.3s',
    },
    mobileMenu: {
      backgroundColor: '#001a5c',
      padding: '16px 24px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
    },
    mobileLink: {
      color: 'rgba(255,255,255,0.9)',
      padding: '12px 8px',
      fontSize: '1rem',
      fontWeight: '600',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      cursor: 'pointer',
      display: 'block',
    },
    mobileApply: {
      marginTop: '12px',
      padding: '12px',
      background: '#c8a84b',
      color: '#0a0f2e',
      fontWeight: '700',
      fontSize: '0.95rem',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      textAlign: 'center',
      width: '100%',
    },
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Source+Sans+3:wght@400;500;600;700&display=swap');

        @keyframes dropdownFade {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .nav-link-btn:hover {
          color: #c8a84b !important;
          background: rgba(255,255,255,0.06) !important;
        }

        .dropdown-item-hover:hover {
          background: #f0f4ff !important;
          color: #003087 !important;
          border-left-color: #003087 !important;
        }

        .apply-btn-hover:hover {
          background: #b8962e !important;
          transform: translateY(-1px);
          box-shadow: 0 4px 14px rgba(200,168,75,0.35) !important;
        }

        .portal-btn-hover:hover {
          background: rgba(255,255,255,0.1) !important;
          border-color: #fff !important;
        }

        .topbar-link-hover:hover {
          color: #c8a84b !important;
        }

        @media (max-width: 900px) {
          .nav-links-desktop { display: none !important; }
          .nav-right-desktop { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>

      {/* ── Top Utility Bar ── */}
      <div style={styles.topBar}>
        <div style={styles.topBarInner}>
          <div style={styles.topBarLeft}>
            <span style={{ color: 'rgba(255,255,255,0.55)' }}>📍</span>
            <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.78rem' }}>
              Vellore | Chennai | Bhopal | Amaravati
            </span>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span>
            <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.78rem' }}>
              📞 +91-416-220-2020
            </span>
          </div>
          <div style={styles.topBarRight}>
            {['Alumni', 'Industry Partners', 'Media', 'Careers'].map((item) => (
              <span
                key={item}
                className="topbar-link-hover"
                style={styles.topBarLink}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main Navbar ── */}
      <nav
        style={{
          ...styles.navbar,
          top: '30px',
          ...(scrolled ? styles.navbarScrolled : {}),
        }}
      >
        <div style={styles.mainNav}>
          <div style={styles.mainNavInner}>

            {/* Logo */}
            <div style={styles.logo}>
              <img src={vitSeal} alt="VIT Seal" style={styles.logoImg} />
              <div style={styles.logoText}>
                <span style={styles.logoTitle}>VIT University</span>
                <span style={styles.logoSub}>Excellence & Innovation</span>
              </div>
            </div>

            {/* Desktop Nav Links */}
            <div className="nav-links-desktop" style={styles.navLinks}>
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  style={styles.navItem}
                  onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className="nav-link-btn"
                    style={{
                      ...styles.navLink,
                      ...(activeDropdown === link.label ? styles.navLinkActive : {}),
                    }}
                    onClick={() => {
                      if (link.href && !link.dropdown) {
                        document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    {link.label}
                    {link.dropdown && (
                      <svg
                        style={{
                          ...styles.chevron,
                          transform: activeDropdown === link.label ? 'rotate(180deg)' : 'rotate(0deg)',
                        }}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </button>

                  {/* Active underline */}
                  {activeDropdown === link.label && (
                    <div style={styles.navLinkUnderline} />
                  )}

                  {/* Dropdown */}
                  {link.dropdown && activeDropdown === link.label && (
                    <div style={styles.dropdown}>
                      {link.dropdown.map((item) => (
                        <span
                          key={item}
                          className="dropdown-item-hover"
                          style={styles.dropdownItem}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop Right Buttons */}
            <div className="nav-right-desktop" style={styles.navRight}>
              <button
                className="portal-btn-hover"
                style={styles.portalBtn}
              >
                Student Portal
              </button>
              <button
                className="apply-btn-hover"
                style={styles.applyBtn}
              >
                Apply Now
              </button>
            </div>

            {/* Hamburger */}
            <button
              className="hamburger-btn"
              style={{ ...styles.hamburger, display: 'none' }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span
                style={{
                  ...styles.bar,
                  transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
                }}
              />
              <span
                style={{
                  ...styles.bar,
                  opacity: menuOpen ? 0 : 1,
                }}
              />
              <span
                style={{
                  ...styles.bar,
                  transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
                }}
              />
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div style={styles.mobileMenu}>
              {navLinks.map((link) => (
                <span
                  key={link.label}
                  style={styles.mobileLink}
                  onClick={() => {
                    setMenuOpen(false);
                    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {link.label}
                </span>
              ))}
              <button style={styles.mobileApply}>Apply Now →</button>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;