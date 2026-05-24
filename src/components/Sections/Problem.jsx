/**
 * Sección Impacto Típico / El Desafío
 * @param {{ eyebrow: string, title: string, list: Array<{ number: string, metric: string, text: string }> }} props
 */
export default function Problem({ eyebrow, title, list }) {
  const displayEyebrow = eyebrow || "IMPACTO TÍPICO EN NUESTROS PROYECTOS";
  const displayTitle = title || "Trabajamos con compañías que buscan crecer con estructura, no con improvisación.";
  
  const defaultList = [
    { number: "+18% – 30%", metric: "Crecimiento en ventas", text: "" },
    { number: "+5 – 12", metric: "Puntos de margen EBITDA", text: "" },
    { number: "-20% – 35%", metric: "Reducción de inventario", text: "" }
  ];

  const items = list && list.length > 0 ? list : defaultList;

  // Iconos SVG para cada indicador
  const icons = [
    // Ventas (gráfico de tendencia alcista)
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>,
    // EBITDA (barras ascendentes)
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="18" y="3" width="4" height="18"></rect>
      <rect x="10" y="8" width="4" height="13"></rect>
      <rect x="2" y="13" width="4" height="8"></rect>
    </svg>,
    // Inventarios (gráfico de tendencia bajista / optimización)
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline>
      <polyline points="17 18 23 18 23 12"></polyline>
    </svg>
  ];

  return (
    <section 
      id="impacto" 
      style={{ 
        backgroundColor: '#fff', 
        padding: '100px clamp(20px, 5vw, 80px)', 
        color: '#0B101E', 
        textAlign: 'center' 
      }}
    >
      <h2 
        className="reveal" 
        style={{ 
          fontSize: 12, 
          fontWeight: 700, 
          letterSpacing: '0.15em', 
          marginBottom: 64, 
          color: '#0B101E',
          textTransform: 'uppercase'
        }}
      >
        {displayEyebrow}
      </h2>
      
      <div 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: 32, 
          maxWidth: 1000, 
          margin: '0 auto', 
          marginBottom: 64 
        }}
      >
        {items.map((item, idx) => (
          <div 
            key={item.metric + idx} 
            className={`reveal reveal-delay-${(idx % 3) + 1} impact-item`}
          >
            <div 
              style={{ 
                fontSize: 'clamp(36px, 4vw, 48px)', 
                fontWeight: 400, 
                fontFamily: 'Times New Roman, serif' 
              }}
            >
              {item.number}
            </div>
            
            <h3 style={{ fontSize: 16, color: '#666', marginTop: 8, fontWeight: 600 }}>
              {item.metric}
            </h3>
            
            <div style={{ marginTop: 16, color: 'var(--gold-accent)' }}>
              {icons[idx % icons.length]}
            </div>
          </div>
        ))}
      </div>
      
      <p 
        className="reveal reveal-delay-4" 
        style={{ fontSize: 16, color: '#444', lineHeight: 1.6, maxWidth: 800, margin: '0 auto' }}
      >
        {displayTitle}
      </p>
    </section>
  );
}
