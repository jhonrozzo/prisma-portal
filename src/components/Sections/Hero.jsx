import { brandConfig } from '../../config/brandConfig';

/**
 * Sección Hero
 * @param {{ eyebrow: string, title: string, description: string, gtmTags: Array<string> }} props
 */
export default function Hero({ eyebrow, title, description, gtmTags }) {
  const whatsappUrl = `https://wa.me/${brandConfig.whatsapp.defaultNumber}?text=${encodeURIComponent(brandConfig.whatsapp.defaultText)}`;

  // Default values just in case
  const displayEyebrow = eyebrow || "ESTRATEGIA • EJECUCIÓN • RESULTADOS";
  const displayTitle = title || "Transformamos crecimiento en rentabilidad medible.";
  const displayDescription = description || "Ejecutamos modelos comerciales que aumentan ventas, optimizan inventarios y protegen el margen.";
  const tags = gtmTags || ["Retail,", "B2B,", "B2C,", "Ecommerce,", "Marketing digital", "y Omnicanal"];

  // Helper function to render title with the styled "italic rentabilidad"
  const renderTitle = (rawTitle) => {
    // Check if the word "rentabilidad" is in the title, and wrap it in a styled span
    if (rawTitle.toLowerCase().includes("rentabilidad")) {
      const parts = rawTitle.split(/rentabilidad/i);
      return (
        <>
          {parts[0]}
          <span style={{ color: 'var(--gold-accent)', fontStyle: 'italic' }}>rentabilidad</span>
          {parts[1]}
        </>
      );
    }
    return rawTitle;
  };

  return (
    <section 
      id="hero" 
      style={{
        minHeight: '100vh',
        display: 'flex', 
        alignItems: 'center',
        padding: '120px clamp(20px, 5vw, 80px)',
        background: 'linear-gradient(135deg, rgba(11,16,30,0.95) 0%, rgba(11,16,30,0.8) 100%), url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop) center/cover'
      }}
    >
      <div style={{ maxWidth: 800 }}>
        <div 
          className="reveal" 
          style={{ 
            color: 'var(--gold-accent)', 
            fontSize: 12, 
            fontWeight: 700, 
            letterSpacing: '0.15em', 
            marginBottom: 24 
          }}
        >
          {displayEyebrow}
        </div>
        
        <h1 
          className="reveal reveal-delay-1" 
          style={{ 
            fontSize: 'clamp(44px, 6vw, 80px)', 
            color: '#fff', 
            fontWeight: 400, 
            lineHeight: 1.1, 
            marginBottom: 32, 
            fontFamily: 'Times New Roman, serif' 
          }}
        >
          {renderTitle(displayTitle)}
        </h1>
        
        <p 
          className="reveal reveal-delay-2" 
          style={{ 
            fontSize: 'clamp(16px, 2vw, 20px)', 
            color: 'rgba(255,255,255,0.8)', 
            maxWidth: 500, 
            marginBottom: 48, 
            lineHeight: 1.6 
          }}
        >
          {displayDescription}
        </p>
        
        <div 
          className="reveal reveal-delay-3" 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 'clamp(24px, 4vw, 48px)', 
            flexWrap: 'wrap' 
          }}
        >
          <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-gold"
          >
            DIAGNOSTIQUEMOS TU NEGOCIO &rarr;
          </a>
          
          <div style={{ borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: 24 }}>
            <div 
              style={{ 
                fontSize: 11, 
                color: 'rgba(255,255,255,0.5)', 
                letterSpacing: '0.1em', 
                marginBottom: 8 
              }}
            >
              CONSULTORÍA ESPECIALIZADA EN
            </div>
            
            <div style={{ fontSize: 16, color: '#fff', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {tags.map((tag, idx) => (
                <span 
                  key={tag + idx} 
                  className="word-animate" 
                  style={{ animationDelay: `${0.6 + idx * 0.2}s` }}
                >
                  {tag}{idx < tags.length - 1 && ' '}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
