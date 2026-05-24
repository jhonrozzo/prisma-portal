import { useState } from 'react';
import alejaImg from '../../assets/aleja.png';
import williamImg from '../../assets/William.jpeg';
import jhonImg from '../../assets/jhorozo.png';

/**
 * Sección Equipo de Liderazgo / Quiénes Somos
 * @param {{ eyebrow: string, title: string, list: Array<Object> }} props
 */
export default function Team({ eyebrow, title, list }) {
  const displayEyebrow = eyebrow || "EQUIPO DE LIDERAZGO";
  const displayTitle = title || "Conoce a nuestros expertos";
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'carousel'
  const [activeLeaderIdx, setActiveLeaderIdx] = useState(0);

  const defaultLeaders = [
    {
      id: "alejandra",
      name: "Alejandra Cely",
      role: "CEO",
      img: alejaImg,
      subtitle: "Más de 20 años liderando resultados comerciales en retail, B2B y omnicanal.",
      points: [
        'Expansión en múltiples países',
        'Más de 1,000 aperturas',
        'Gestión de ventas, margen y rotación',
        'Modelos omnicanal implementados',
        'Responsabilidad directa sobre resultados comerciales, margen y expansión'
      ]
    },
    {
      id: "william",
      name: "William Baquero",
      role: "Socio Consultor",
      img: williamImg,
      subtitle: "+13 años generando impacto en Supply Chain, planeación integrada y rentabilidad del negocio",
      points: [
        'Planeación estrategica integrada (S&OP / IBP)',
        'Optimización de inventarios y eficiencia operativa',
        'Planeación de demanda y abastecimiento',
        'Gestión de KPIs y performance operacional',
        'Analítica avanzada y Business Intelligence'
      ]
    },
    {
      id: "jhon",
      name: "Jhon Rozo",
      role: "Socio consultor",
      img: jhonImg,
      subtitle: "+12 años liderando la evolución digital en retail, integrando ecommerce, datos y automatización.",
      points: [
        'Ecommerce multi-país (VTEX & Shopify)',
        'Implementación de soluciones con IA',
        'Arquitecturas digitales y omnicanalidad',
        'Liderazgo de equipos y proyectos estratégicos',
        'Analítica y performance (GA4, BI)',
        'Automatización de procesos y eficiencia'
      ]
    }
  ];

  const leaders = list && list.length > 0 ? list.map((ldr, idx) => ({
    ...ldr,
    img: ldr.img || defaultLeaders[idx % defaultLeaders.length].img
  })) : defaultLeaders;

  const activeLeader = leaders[activeLeaderIdx] || leaders[0];

  return (
    <section 
      id="liderazgo" 
      style={{ 
        backgroundColor: '#fff', 
        padding: '0 clamp(20px, 5vw, 80px) 120px', 
        color: '#0B101E' 
      }}
    >
      <div 
        className="reveal" 
        style={{ 
          maxWidth: 1200, 
          margin: '0 auto', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-end', 
          marginBottom: 64, 
          flexWrap: 'wrap', 
          gap: 24 
        }}
      >
        <div style={{ textAlign: 'left' }}>
          <div 
            style={{ 
              fontSize: 12, 
              fontWeight: 700, 
              letterSpacing: '0.15em', 
              color: 'var(--gold-accent)', 
              marginBottom: 16 
            }}
          >
            {displayEyebrow}
          </div>
          
          <h2 style={{ fontSize: 'clamp(32px, 4vw, 40px)', fontFamily: 'Times New Roman, serif', fontWeight: 400 }}>
            {displayTitle}
          </h2>
        </div>
        
        {/* Toggle View Mode */}
        <div style={{ display: 'flex', border: '1px solid rgba(0,0,0,0.1)', borderRadius: 4, overflow: 'hidden' }}>
          <button 
            onClick={() => setViewMode('grid')}
            title="Vista Cuadrícula"
            aria-label="Ver en cuadrícula"
            style={{
              background: viewMode === 'grid' ? '#0B101E' : 'transparent',
              color: viewMode === 'grid' ? '#fff' : '#666',
              padding: '10px 16px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              border: 'none', 
              transition: 'all 0.3s ease', 
              cursor: 'pointer'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
          </button>
          
          <button 
            onClick={() => setViewMode('carousel')}
            title="Vista Detalle"
            aria-label="Ver en detalle"
            style={{
              background: viewMode === 'carousel' ? '#0B101E' : 'transparent',
              color: viewMode === 'carousel' ? '#fff' : '#666',
              padding: '10px 16px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              border: 'none', 
              transition: 'all 0.3s ease', 
              cursor: 'pointer'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
              <line x1="4" y1="16" x2="20" y2="16"></line>
              <line x1="4" y1="8" x2="20" y2="8"></line>
            </svg>
          </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        /* ── GRID VIEW ── */
        <div 
          className="mobile-carousel" 
          style={{ 
            maxWidth: 1200, 
            margin: '0 auto', 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: 40, 
            animation: 'fadeIn 0.5s ease' 
          }}
        >
          {leaders.map(ldr => (
            <div key={ldr.id} style={{ display: 'flex', flexDirection: 'column' }}>
              <img 
                src={ldr.img} 
                alt={`Retrato de ${ldr.name}, ${ldr.role} de Prisma Consulting`} 
                loading="lazy"
                style={{ 
                  width: '100%', 
                  aspectRatio: '4/5', 
                  objectFit: 'cover', 
                  borderRadius: 2, 
                  marginBottom: 24, 
                  boxShadow: '0 10px 30px rgba(0,0,0,0.05)' 
                }} 
              />
              
              <h3 style={{ fontSize: 24, fontFamily: 'Times New Roman, serif', marginBottom: 8, color: '#0B101E' }}>
                {ldr.name}
              </h3>
              
              {ldr.role && (
                <div 
                  style={{ 
                    fontSize: 12, 
                    color: 'var(--gold-accent)', 
                    fontWeight: 700, 
                    letterSpacing: '0.1em', 
                    marginBottom: 16 
                  }}
                >
                  {ldr.role}
                </div>
              )}
              
              <p style={{ fontSize: 14, color: '#555', marginBottom: 24, minHeight: 60 }}>
                {ldr.subtitle}
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {ldr.points.map((pt, i) => (
                  <div 
                    key={i} 
                    style={{ 
                      display: 'flex', 
                      gap: 12, 
                      alignItems: 'flex-start', 
                      fontSize: 13, 
                      color: '#666' 
                    }}
                  >
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="var(--gold-accent)" 
                      strokeWidth="2" 
                      style={{ flexShrink: 0, marginTop: 2 }}
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    {pt}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* ── DETAIL CAROUSEL VIEW ── */
        <div style={{ animation: 'fadeIn 0.5s ease' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 40, flexWrap: 'wrap' }}>
            {leaders.map((ldr, idx) => (
              <button 
                key={ldr.id}
                onClick={() => setActiveLeaderIdx(idx)}
                style={{
                  background: activeLeaderIdx === idx ? '#0B101E' : 'transparent',
                  color: activeLeaderIdx === idx ? '#fff' : '#0B101E',
                  border: `1px solid ${activeLeaderIdx === idx ? '#0B101E' : 'rgba(0,0,0,0.1)'}`,
                  padding: '8px 16px', 
                  borderRadius: 2, 
                  fontSize: 12, 
                  fontWeight: 600, 
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
              >
                {ldr.name}
              </button>
            ))}
          </div>
          
          <div 
            style={{ 
              maxWidth: 1000, 
              margin: '0 auto', 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: 64, 
              alignItems: 'center' 
            }}
          >
            <div style={{ flex: '1 1 300px', animation: 'fadeIn 0.5s ease' }} key={activeLeader.img}>
              <img 
                src={activeLeader.img} 
                alt={activeLeader.name} 
                loading="lazy"
                style={{ 
                  width: '100%', 
                  borderRadius: 2, 
                  objectFit: 'cover', 
                  aspectRatio: '4/5', 
                  boxShadow: '0 20px 40px rgba(0,0,0,0.08)' 
                }} 
              />
            </div>
            
            <div style={{ flex: '1 1 400px', animation: 'fadeIn 0.5s ease' }} key={activeLeader.id}>
              <h2 style={{ fontSize: 32, fontFamily: 'Times New Roman, serif', marginBottom: 8, fontWeight: 400 }}>
                {activeLeader.name}{activeLeader.role ? `, ${activeLeader.role}` : ''}
              </h2>
              
              <div style={{ fontSize: 14, letterSpacing: '0.3em', color: '#999', marginBottom: 24 }}>
                P R I S M A   C O N S U L T I N G
              </div>
              
              <p style={{ fontSize: 16, fontWeight: 600, marginBottom: 32 }}>
                {activeLeader.subtitle}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                {activeLeader.points.map((item, idx) => (
                  <div 
                    key={idx} 
                    style={{ 
                      display: 'flex', 
                      gap: 12, 
                      alignItems: 'flex-start', 
                      fontSize: 14, 
                      color: '#555' 
                    }}
                  >
                    <svg 
                      width="20" 
                      height="20" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="var(--gold-accent)" 
                      strokeWidth="2" 
                      style={{ flexShrink: 0 }}
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
