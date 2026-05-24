import { default as React } from 'react';

/**
 * Sección En Qué Somos Expertos / Servicios
 * @param {{ eyebrow: string, title: string, list: Array<{ title: string, desc: string }> }} props
 */
export default function Services({ eyebrow, list }) {
  const displayEyebrow = eyebrow || "EN QUÉ SOMOS EXPERTOS";

  const defaultList = [
    { 
      title: 'EXPANSIÓN DE CANALES',
      desc: 'Diseñamos y optimizamos modelos B2B, B2C y D2C. Estructuramos redes de distribución y retail con foco en escalabilidad.'
    },
    { 
      title: 'MARKETING DIGITAL Y GTM',
      desc: 'Definimos posicionamiento y planes de lanzamiento. Marketing estratégico para generar demanda real y sostenida.'
    },
    { 
      title: 'ECOMMERCE Y OMNICANALIDAD',
      desc: 'Integramos canales físicos y digitales. Optimizamos plataformas eCommerce (B2B/B2C) para maximizar la conversión.'
    },
    { 
      title: 'DATOS E INTELIGENCIA ARTIFICIAL',
      desc: 'Implementamos IA, modelos predictivos y tableros de control con KPI claros para tomar decisiones estratégicas basadas en datos.'
    },
    { 
      title: 'GOBIERNO COMERCIAL Y RENTABILIDAD',
      desc: 'Establecemos políticas de pricing, optimizamos márgenes y aseguramos control financiero mientras el negocio escala.'
    },
    { 
      title: 'COACHING Y ALINEACIÓN',
      desc: 'Fortalecemos el liderazgo y entrenamos equipos comerciales en gestión por indicadores y foco en resultados.'
    }
  ];

  const items = list && list.length > 0 ? list : defaultList;

  // Iconos geométricos 2px stroke
  const icons = [
    // Expansión
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
      <line x1="12" y1="22.08" x2="12" y2="12"></line>
    </svg>,
    // Marketing
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="12" cy="12" r="10"></circle>
      <circle cx="12" cy="12" r="6"></circle>
      <circle cx="12" cy="12" r="2"></circle>
    </svg>,
    // eCommerce
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>,
    // Datos/IA
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
      <rect x="9" y="9" width="6" height="6"></rect>
      <line x1="9" y1="1" x2="9" y2="4"></line>
      <line x1="15" y1="1" x2="15" y2="4"></line>
      <line x1="9" y1="20" x2="9" y2="23"></line>
      <line x1="15" y1="20" x2="15" y2="23"></line>
      <line x1="20" y1="9" x2="23" y2="9"></line>
      <line x1="20" y1="14" x2="23" y2="14"></line>
      <line x1="1" y1="9" x2="4" y2="9"></line>
      <line x1="1" y1="14" x2="4" y2="14"></line>
    </svg>,
    // Gobierno
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
    </svg>,
    // Coaching
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
  ];

  return (
    <section 
      id="expertos" 
      style={{ 
        backgroundColor: '#fff', 
        padding: '0 clamp(20px, 5vw, 80px) 100px', 
        color: '#0B101E', 
        textAlign: 'center' 
      }}
    >
      <div style={{ width: '100%', height: 1, backgroundColor: 'rgba(0,0,0,0.1)', marginBottom: 80 }}></div>
      <h2 
        className="reveal" 
        style={{ 
          fontSize: 12, 
          fontWeight: 700, 
          letterSpacing: '0.15em', 
          marginBottom: 64,
          textTransform: 'uppercase'
        }}
      >
        {displayEyebrow}
      </h2>

      <div 
        className="mobile-carousel" 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: 40, 
          maxWidth: 1200, 
          margin: '0 auto' 
        }}
      >
        {items.map((item, idx) => (
          <div 
            key={item.title + idx} 
            className={`reveal reveal-delay-${(idx % 3) + 1} service-card`}
          >
            <div className="service-icon-wrapper">
              {icons[idx % icons.length]}
            </div>
            
            <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 16 }}>
              {item.title}
            </h3>
            
            <div style={{ fontSize: 14, color: '#666', lineHeight: 1.6 }}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
