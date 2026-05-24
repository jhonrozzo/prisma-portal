/**
 * Sección Metodología / La Solución
 * @param {{ eyebrow: string, title: string, description: string, phases: Array<{ title: string, description: string }> }} props
 */
export default function Solution({ eyebrow, title, description, phases }) {
  const displayEyebrow = eyebrow || "CÓMO PENSAMOS EL CRECIMIENTO";
  const displayTitle = title || "Estrategia sin ejecución no es estrategia.";
  const displayDescription = description || "El crecimiento sostenible no depende de vender más. Depende de diseñar, ejecutar y medir lo que realmente genera valor.";
  
  const defaultPhases = [
    { title: "Entendemos el negocio a profundidad", description: "" },
    { title: "Diseñamos la estrategia correcta", description: "" },
    { title: "Ejecutamos con disciplina y foco", description: "" },
    { title: "Medimos, ajustamos y escalamos", description: "" }
  ];

  const listPhases = phases && phases.length > 0 ? phases : defaultPhases;

  return (
    <section 
      id="metodologia" 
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
          gap: 80 
        }}
      >
        {/* Left column */}
        <div className="reveal" style={{ flex: '1 1 400px' }}>
          <div 
            style={{ 
              fontSize: 12, 
              fontWeight: 700, 
              letterSpacing: '0.15em', 
              color: 'var(--gold-accent)', 
              marginBottom: 24 
            }}
          >
            {displayEyebrow}
          </div>
          
          <h2 
            style={{ 
              fontSize: 'clamp(32px, 4vw, 48px)', 
              fontWeight: 400, 
              fontFamily: 'Times New Roman, serif', 
              marginBottom: 24, 
              lineHeight: 1.1 
            }}
          >
            {displayTitle}
          </h2>
          
          <p style={{ fontSize: 16, color: '#666', lineHeight: 1.6 }}>
            {displayDescription}
          </p>
        </div>
        
        {/* Right column */}
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: 24 }}>
          {listPhases.map((phase, idx) => (
            <div 
              key={phase.title + idx} 
              className={`reveal reveal-delay-${idx + 1}`} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 24, 
                borderBottom: '1px solid rgba(0,0,0,0.05)', 
                paddingBottom: 24 
              }}
            >
              <div 
                style={{ 
                  width: 40, 
                  height: 40, 
                  backgroundColor: '#0B101E', 
                  color: '#fff', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontWeight: 600, 
                  fontSize: 14 
                }}
              >
                0{idx + 1}
              </div>
              
              <div>
                <div style={{ fontSize: 18, fontWeight: 500 }}>
                  {phase.title}
                </div>
                {phase.description && (
                  <div style={{ fontSize: 14, color: '#666', marginTop: 4 }}>
                    {phase.description}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
