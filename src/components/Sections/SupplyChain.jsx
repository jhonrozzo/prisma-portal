/**
 * Sección Supply Chain & Operaciones (B2B Optimized Version)
 * @param {{ eyebrow: string, title: string, description: string, points: Array<string> }} props
 */
export default function SupplyChain({ eyebrow, title, description, points }) {
  const displayEyebrow = eyebrow || "SUPPLY CHAIN & OPERACIONES";
  const displayTitle = title || "Operaciones que protegen el margen.";
  const displayDescription = description || "Una estrategia comercial agresiva requiere una cadena de suministro impecable. Integramos las operaciones para respaldar la venta frontal.";
  
  const defaultPoints = [
    "Planeación de Demanda (S&OP)", 
    "Optimización de Inventarios y Rotación", 
    "Eficiencia Logística y Distribución", 
    "Modelos de Omnicanalidad sin fricción"
  ];

  const listPoints = points && points.length > 0 ? points : defaultPoints;

  return (
    <section 
      id="supply-chain" 
      style={{ 
        backgroundColor: '#fff', 
        padding: '120px clamp(20px, 5vw, 80px)', 
        color: '#0B101E' 
      }}
    >
      <div 
        style={{ 
          maxWidth: 1200, 
          margin: '0 auto', 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: 64, 
          alignItems: 'center' 
        }}
      >
        <div className="reveal" style={{ flex: '1 1 500px' }}>
          <img 
            src="https://images.unsplash.com/photo-1586528116311-ad8ed7c508b0?q=80&w=1200&auto=format&fit=crop" 
            alt="Cadena de Suministro y Operaciones de Prisma Consulting" 
            loading="lazy"
            style={{ width: '100%', borderRadius: 2, filter: 'grayscale(100%) contrast(1.1)' }} 
          />
        </div>
        
        <div className="reveal reveal-delay-1" style={{ flex: '1 1 400px' }}>
          <div 
            style={{ 
              fontSize: 11, 
              fontWeight: 700, 
              letterSpacing: '0.1em', 
              color: 'var(--gold-accent)', 
              marginBottom: 16 
            }}
          >
            {displayEyebrow}
          </div>
          
          <h2 
            style={{ 
              fontSize: 'clamp(28px, 3vw, 40px)', 
              fontFamily: 'Times New Roman, serif', 
              fontWeight: 400, 
              marginBottom: 24 
            }}
          >
            {displayTitle}
          </h2>
          
          <p style={{ fontSize: 16, color: '#666', marginBottom: 32, lineHeight: 1.6 }}>
            {displayDescription}
          </p>
          
          <ul 
            style={{ 
              listStyle: 'none', 
              padding: 0, 
              margin: 0, 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 16 
            }}
          >
            {listPoints.map((item, idx) => (
              <li 
                key={item + idx} 
                style={{ 
                  display: 'flex', 
                  gap: 12, 
                  alignItems: 'center', 
                  fontSize: 15, 
                  fontWeight: 600, 
                  color: '#333' 
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold-accent)" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
