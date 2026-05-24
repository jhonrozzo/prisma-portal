import { useState } from 'react';
import logoImg from '../../assets/logo-white.svg';
import { brandConfig } from '../../config/brandConfig';

const FlagDO = () => (
  <svg 
    width="28" 
    height="20" 
    viewBox="0 0 28 20" 
    xmlns="http://www.w3.org/2000/svg" 
    style={{ borderRadius: 2, display: 'block', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}
  >
    <rect width="28" height="20" fill="#fff" />
    <rect width="12" height="8" fill="#002D62" />
    <rect x="16" y="12" width="12" height="8" fill="#002D62" />
    <rect x="16" width="12" height="8" fill="#CE1126" />
    <rect y="12" width="12" height="8" fill="#CE1126" />
  </svg>
);

const FlagCO = () => (
  <svg 
    width="28" 
    height="20" 
    viewBox="0 0 28 20" 
    xmlns="http://www.w3.org/2000/svg" 
    style={{ borderRadius: 2, display: 'block', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}
  >
    <rect width="28" height="10" fill="#FCD116" />
    <rect y="10" width="28" height="5" fill="#003893" />
    <rect y="15" width="28" height="5" fill="#CE1126" />
  </svg>
);

export default function Footer() {
  const [activeCountry, setActiveCountry] = useState('DO'); // 'DO' or 'CO'
  const currentCountryConfig = brandConfig.countries[activeCountry];

  return (
    <footer 
      style={{ 
        backgroundColor: '#050811', 
        padding: '80px clamp(20px, 5vw, 80px) 40px', 
        borderTop: '1px solid rgba(255,255,255,0.05)' 
      }}
    >
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          flexWrap: 'wrap', 
          gap: 48, 
          marginBottom: 48 
        }}
      >
        {/* Brand details */}
        <div style={{ flex: '1 1 300px' }}>
          <a href="#hero" aria-label="Ir al Inicio" style={{ display: 'flex', marginBottom: 24 }}>
            <img 
              src={logoImg} 
              alt="PRISMA Consulting" 
              style={{ height: 56 }} 
            />
          </a>
          
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', maxWidth: 300, lineHeight: 1.6 }}>
            Consultoría en Crecimiento Comercial, Ejecución y Supply Chain para organizaciones que escalan en LATAM.
          </div>
        </div>

        {/* Dynamic Address & Contact Selector */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', gap: 16 }}>
            <button
              onClick={() => setActiveCountry('DO')}
              aria-label="República Dominicana"
              style={{
                opacity: activeCountry === 'DO' ? 1 : 0.3,
                transition: 'opacity 0.3s',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0
              }}
            >
              <FlagDO />
            </button>
            
            <button
              onClick={() => setActiveCountry('CO')}
              aria-label="Colombia"
              style={{
                opacity: activeCountry === 'CO' ? 1 : 0.3,
                transition: 'opacity 0.3s',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0
              }}
            >
              <FlagCO />
            </button>
          </div>

          <div style={{ minHeight: '80px', fontSize: 14, color: 'rgba(255,255,255,0.8)' }}>
            <strong style={{ display: 'block', color: '#fff', marginBottom: 8 }}>
              {currentCountryConfig.label}
            </strong>
            <span style={{ display: 'block', marginBottom: 8, lineHeight: 1.5 }}>
              {currentCountryConfig.address}
            </span>
            <a 
              href={currentCountryConfig.phoneLink} 
              style={{ color: 'var(--gold-accent)', textDecoration: 'none', fontWeight: 600 }}
            >
              {currentCountryConfig.phone}
            </a>
          </div>
        </div>

        {/* Social media icons */}
        <div style={{ flex: '1 1 200px' }}>
          <div 
            style={{ 
              fontSize: 12, 
              fontWeight: 700, 
              letterSpacing: '0.15em', 
              color: 'var(--gold-accent)', 
              marginBottom: 24 
            }}
          >
            SÍGUENOS
          </div>
          
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {/* LinkedIn */}
            <a 
              href={brandConfig.social.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon" 
              aria-label="LinkedIn"
              style={{ 
                width: 40, 
                height: 40, 
                borderRadius: '50%', 
                border: '1px solid rgba(255,255,255,0.2)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: '#fff' 
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
            
            {/* Instagram */}
            <a 
              href={brandConfig.social.instagram} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon" 
              aria-label="Instagram"
              style={{ 
                width: 40, 
                height: 40, 
                borderRadius: '50%', 
                border: '1px solid rgba(255,255,255,0.2)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: '#fff' 
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            
            {/* TikTok */}
            <a 
              href={brandConfig.social.tiktok} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon" 
              aria-label="TikTok"
              style={{ 
                width: 40, 
                height: 40, 
                borderRadius: '50%', 
                border: '1px solid rgba(255,255,255,0.2)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: '#fff' 
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
              </svg>
            </a>
            
            {/* YouTube */}
            <a 
              href={brandConfig.social.youtube} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon" 
              aria-label="YouTube"
              style={{ 
                width: 40, 
                height: 40, 
                borderRadius: '50%', 
                border: '1px solid rgba(255,255,255,0.2)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: '#fff' 
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
              </svg>
            </a>
            
            {/* Email */}
            <a 
              href={`mailto:${brandConfig.social.email}`} 
              className="social-icon" 
              aria-label="Enviar correo"
              style={{ 
                width: 40, 
                height: 40, 
                borderRadius: '50%', 
                border: '1px solid rgba(255,255,255,0.2)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: '#fff' 
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </a>
          </div>
        </div>
      </div>
      
      <div 
        style={{ 
          borderTop: '1px solid rgba(255,255,255,0.1)', 
          paddingTop: 24, 
          fontSize: 12, 
          color: 'rgba(255,255,255,0.4)', 
          display: 'flex', 
          justifyContent: 'space-between', 
          flexWrap: 'wrap', 
          gap: 16 
        }}
      >
        <div>&copy; {new Date().getFullYear()} {brandConfig.name}. Todos los derechos reservados.</div>
        
        <div style={{ display: 'flex', gap: 24 }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.3s ease' }}>
            Política de Privacidad
          </a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.3s ease' }}>
            Términos y Condiciones
          </a>
        </div>
      </div>
    </footer>
  );
}
