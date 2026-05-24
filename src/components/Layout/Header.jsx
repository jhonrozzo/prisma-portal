import { useState, useEffect } from 'react';
import logoImg from '../../assets/logo-white.svg';
import { brandConfig } from '../../config/brandConfig';

export default function Header() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  const whatsappUrl = `https://wa.me/${brandConfig.whatsapp.defaultNumber}?text=${encodeURIComponent(brandConfig.whatsapp.defaultText)}`;

  return (
    <>
      {/* ── SITE HEADER ── */}
      <nav 
        style={{
          position: 'fixed',
          top: 0,
          width: '100%',
          zIndex: 900,
          padding: '20px clamp(20px, 5vw, 80px)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: navScrolled ? 'rgba(11, 16, 30, 0.95)' : 'transparent',
          backdropFilter: navScrolled ? 'blur(10px)' : 'none',
          borderBottom: navScrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
          transition: 'all 0.3s ease'
        }}
      >
        <a href="#hero" aria-label="Ir al Inicio" style={{ display: 'flex' }}>
          <img 
            src={logoImg} 
            alt="PRISMA Consulting" 
            style={{ height: 44 }} 
          />
        </a>
        
        <div 
          style={{ 
            gap: 32, 
            alignItems: 'center', 
            fontSize: 11, 
            fontWeight: 600, 
            letterSpacing: '0.1em' 
          }} 
          className="nav-desktop-only"
        >
          <a href="#hero" className="nav-link">INICIO</a>
          <a href="#expertos" className="nav-link">SERVICIOS</a>
          <a href="#casos" className="nav-link">CASOS DE ÉXITO</a>
          <a href="#metodologia" className="nav-link">METODOLOGÍA</a>
          <a href="#liderazgo" className="nav-link">QUIÉNES SOMOS</a>
          <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-gold btn-sm"
          >
            DIAGNOSTIQUEMOS TU NEGOCIO &rarr;
          </a>
        </div>

        <button 
          className="nav-hamburger" 
          aria-expanded={mobileOpen} 
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menú de navegación"
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* ── MOBILE OVERLAY MENU ── */}
      <div 
        className={`nav-mobile-overlay${mobileOpen ? ' open' : ''}`} 
        style={{ backgroundColor: 'rgba(11, 16, 30, 0.98)' }}
      >
        <a href="#hero" className="nav-link-mobile" onClick={closeMenu}>Inicio</a>
        <a href="#expertos" className="nav-link-mobile" onClick={closeMenu}>Servicios</a>
        <a href="#casos" className="nav-link-mobile" onClick={closeMenu}>Casos de Éxito</a>
        <a href="#metodologia" className="nav-link-mobile" onClick={closeMenu}>Metodología</a>
        <a href="#liderazgo" className="nav-link-mobile" onClick={closeMenu}>Quiénes Somos</a>
        
        <a 
          href={whatsappUrl} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-gold" 
          style={{ width: '100%', marginTop: 32, textAlign: 'center' }} 
          onClick={closeMenu}
        >
          Diagnostiquemos tu negocio
        </a>
        
        <button className="btn-close-mobile" onClick={closeMenu}>
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            style={{ marginBottom: 8 }}
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
          Cerrar Menú
        </button>
      </div>
    </>
  );
}
