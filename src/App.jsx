import { useEffect, useState } from 'react';
import { useWordPressData } from './hooks/useWordPressData';
import { brandConfig } from './config/brandConfig';

// Layout & UI Components
import Preloader from './components/UI/Preloader';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';

// Sections
import Hero from './components/Sections/Hero';
import Problem from './components/Sections/Problem';
import Services from './components/Sections/Services';
import Cases from './components/Sections/Cases';
import Solution from './components/Sections/Solution';
import Team from './components/Sections/Team';
import Contact from './components/Sections/Contact';

import './index.css';

/* ─── Scroll Reveal Hook ─── */
function useScrollReveal(trigger) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [trigger]);
}

/* ─── Scroll Spy hook (Tracks active section) ─── */
function useScrollSpy(sectionIds) {
  const [activeId, setActiveId] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    
    return () => observer.disconnect();
  }, [sectionIds]);
  
  return activeId;
}

export default function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const { wpData, loading } = useWordPressData('inicio');

  // Trigger scroll reveal animations when preloader hides and data completes loading
  useScrollReveal(showPreloader || loading);
  
  // Track active section for navigation
  useScrollSpy(['hero', 'impacto', 'expertos', 'casos', 'metodologia', 'liderazgo']);

  useEffect(() => {
    // Enable scroll reveal animations — class added so CSS can progressively
    // hide elements and reveal them via IntersectionObserver
    document.documentElement.classList.add('js-reveal-ready');
    const timer = setTimeout(() => setShowPreloader(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const whatsappUrl = `https://wa.me/${brandConfig.whatsapp.defaultNumber}?text=${encodeURIComponent(brandConfig.whatsapp.defaultText)}`;

  return (
    <>
      {/* Preloader overlay */}
      <Preloader show={showPreloader} />

      <div style={{ backgroundColor: '#0B101E', color: '#fff', fontFamily: 'var(--font-body)' }}>
        {/* Header navigation */}
        <Header />

        {/* Hero Section */}
        <Hero 
          eyebrow={wpData?.hero_eyebrow}
          title={wpData?.hero_title}
          description={wpData?.hero_description}
          gtmTags={wpData?.hero_gtm_tags}
        />

        {/* Impacto Típico / El Desafío */}
        <Problem 
          eyebrow={wpData?.problem_eyebrow}
          title={wpData?.problem_title}
          list={wpData?.problem_list}
        />

        {/* En qué somos expertos / Servicios */}
        <Services 
          eyebrow={wpData?.services_eyebrow}
          title={wpData?.services_title}
          list={wpData?.services_list}
        />

        {/* Casos de Éxito / Resultados */}
        <Cases 
          eyebrow={wpData?.results_eyebrow}
          metrics={wpData?.results_metrics}
        />

        {/* Metodología / Cómo lo Hacemos */}
        <Solution 
          eyebrow={wpData?.solution_eyebrow}
          title={wpData?.solution_title}
          description={wpData?.solution_description}
          phases={wpData?.solution_phases}
        />

        {/* Equipo de liderazgo / Quiénes Somos */}
        <Team 
          eyebrow={wpData?.team_eyebrow}
          title={wpData?.team_title}
          list={wpData?.team_list}
        />

        {/* CTA final */}
        <Contact 
          title={wpData?.contact_cta_title}
          subtitle={wpData?.contact_cta_subtitle}
          buttonText={wpData?.contact_cta_button}
        />

        {/* Footer info & links */}
        <Footer />

        {/* Floating WhatsApp CTA */}
        <a 
          href={whatsappUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            position: 'fixed',
            bottom: 'clamp(16px, 4vw, 24px)',
            right: 'clamp(16px, 4vw, 24px)',
            backgroundColor: '#25D366',
            color: '#fff',
            borderRadius: '50%',
            width: 'clamp(50px, 12vw, 60px)',
            height: 'clamp(50px, 12vw, 60px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(37, 211, 102, 0.4)',
            zIndex: 9999,
            transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 12px 30px rgba(37, 211, 102, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(37, 211, 102, 0.4)';
          }}
          aria-label="Contactar por WhatsApp"
        >
          <svg width="60%" height="60%" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </a>

        {/* Global base layout styles */}
        <style>{`
          .impact-item {
            border-right: 1px solid rgba(255, 255, 255, 0.1);
          }
          .impact-item:last-child {
            border-right: none;
          }
          @media (max-width: 992px) {
            .nav-desktop-only { display: none !important; }
          }
          @media (min-width: 993px) {
            .nav-desktop-only { display: flex !important; }
          }
          @media (max-width: 768px) {
            .impact-item {
              border-right: none;
              border-bottom: 1px solid rgba(255, 255, 255, 0.1);
              padding-bottom: 32px;
            }
            .impact-item:last-child {
              border-bottom: none;
              padding-bottom: 0;
            }
          }
        `}</style>
      </div>
    </>
  );
}
