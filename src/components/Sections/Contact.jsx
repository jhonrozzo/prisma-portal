import { brandConfig } from '../../config/brandConfig';

/**
 * Sección de CTA de Contacto final
 * @param {{ title: string, subtitle: string, buttonText: string }} props
 */
export default function Contact({ title, subtitle, buttonText }) {
  const displayTitle = title || "No es teoría. Es ejecución.";
  const displaySubtitle = subtitle || "Hablemos de lo que podemos lograr juntos.";
  const displayButtonText = buttonText || "CONSTRUYAMOS TU PLAN DE CRECIMIENTO";
  
  const whatsappUrl = `https://wa.me/${brandConfig.whatsapp.defaultNumber}?text=${encodeURIComponent(brandConfig.whatsapp.defaultText)}`;

  const renderSubtitle = (text) => {
    if (text.toLowerCase().includes("juntos.")) {
      const parts = text.split(/juntos\./i);
      return (
        <>
          {parts[0]}
          <span style={{ color: 'var(--gold-accent)', fontStyle: 'italic' }}>juntos.</span>
          {parts[1]}
        </>
      );
    }
    return text;
  };

  return (
    <section 
      id="contacto" 
      style={{
        padding: '120px 20px', 
        textAlign: 'center',
        background: 'linear-gradient(to bottom, #0B101E, #050811)'
      }}
    >
      <h2 
        className="reveal" 
        style={{ 
          fontSize: 'clamp(32px, 4vw, 48px)', 
          fontFamily: 'Times New Roman, serif', 
          fontWeight: 400, 
          color: '#fff', 
          marginBottom: 16 
        }}
      >
        {displayTitle}
      </h2>
      
      <h2 
        className="reveal reveal-delay-1" 
        style={{ 
          fontSize: 'clamp(32px, 4vw, 48px)', 
          fontFamily: 'Times New Roman, serif', 
          fontWeight: 400, 
          color: '#fff', 
          marginBottom: 48 
        }}
      >
        {renderSubtitle(displaySubtitle)}
      </h2>
      
      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="reveal reveal-delay-2 btn-gold"
      >
        {displayButtonText} &rarr;
      </a>
    </section>
  );
}
