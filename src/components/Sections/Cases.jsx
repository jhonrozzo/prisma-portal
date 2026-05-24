/**
 * Sección Casos de Éxito / Métricas de Impacto
 * @param {{ eyebrow: string, metrics: Array<{ number: string, metric: string, description: string }> }} props
 */
export default function Cases({ eyebrow, metrics }) {
  const displayEyebrow = eyebrow || "CASOS DE ÉXITO";
  
  const defaultMetrics = [
    { number: "+18%", metric: "VENTAS", description: "Reestructuración comercial + optimización de portafolio", img: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=600&auto=format&fit=crop" },
    { number: "+7", metric: "PTS EBITDA", description: "Disciplina comercial + gestión de margen", img: "https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=600&auto=format&fit=crop" },
    { number: "-25%", metric: "INVENTARIO", description: "Optimización de supply chain que impulsa la rentabilidad", img: "https://images.unsplash.com/photo-1586528116311-ad8ed7c508b0?q=80&w=600&auto=format&fit=crop" }
  ];

  const items = metrics && metrics.length > 0 ? metrics : defaultMetrics;

  const defaultImages = [
    "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1586528116311-ad8ed7c508b0?q=80&w=600&auto=format&fit=crop"
  ];

  return (
    <section 
      id="casos" 
      style={{ 
        padding: '100px clamp(20px, 5vw, 80px)', 
        backgroundColor: '#0B101E', 
        textAlign: 'center' 
      }}
    >
      <div 
        className="reveal" 
        style={{ 
          fontSize: 12, 
          fontWeight: 700, 
          letterSpacing: '0.15em', 
          marginBottom: 64, 
          color: 'var(--gold-accent)' 
        }}
      >
        {displayEyebrow}
      </div>

      <div 
        className="mobile-carousel" 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: 32, 
          maxWidth: 1200, 
          margin: '0 auto', 
          marginBottom: 64 
        }}
      >
        {items.map((item, idx) => {
          const bgImg = item.img || defaultImages[idx % defaultImages.length];
          return (
            <div 
              key={item.metric + idx} 
              className={`reveal reveal-delay-${idx + 1} case-card`} 
              style={{
                position: 'relative', 
                height: 260, 
                border: '1px solid rgba(255,255,255,0.1)', 
                borderRadius: 2,
                background: `linear-gradient(rgba(11,16,30,0.8), rgba(11,16,30,0.9)), url(${bgImg}) center/cover`,
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center', 
                padding: 32
              }}
            >
              <div 
                className="case-num" 
                style={{ 
                  fontSize: 48, 
                  fontFamily: 'Times New Roman, serif', 
                  color: 'var(--gold-accent)', 
                  marginBottom: 8 
                }}
              >
                {item.number}
              </div>
              
              <div 
                style={{ 
                  fontSize: 16, 
                  fontWeight: 600, 
                  letterSpacing: '0.1em', 
                  marginBottom: 16,
                  color: '#fff'
                }}
              >
                {item.metric}
              </div>
              
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
                {item.description || item.desc || ""}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
