import { useEffect, useState } from 'react';
import defaultContent from '../config/defaultContent.json';

/**
 * Custom Hook para obtener la data desde WordPress REST API
 * Implementa control de timeout, manejo de errores y fallback resiliente.
 * 
 * @param {string} pageSlug Slug de la página a consultar (default: 'inicio')
 * @returns {{ wpData: Object, loading: boolean, error: string|null, isFallback: boolean }}
 */
export function useWordPressData(pageSlug = 'inicio') {
  const [wpData, setWpData] = useState(defaultContent.acf);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 segundos de timeout

    const fetchWPContent = async () => {
      try {
        const baseApiUrl = import.meta.env.VITE_WORDPRESS_API_URL || window.location.origin;
        const apiUrl = `${baseApiUrl}/wp-json/wp/v2/pages?slug=${pageSlug}`;
        
        const response = await fetch(apiUrl, { signal: controller.signal });
        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data && data.length > 0 && data[0].acf) {
          // Combinar la data recibida de ACF con el default en caso de que falten campos
          const mergedData = {
            ...defaultContent.acf,
            ...data[0].acf
          };
          setWpData(mergedData);
          setError(null);
          setIsFallback(false);
        } else {
          throw new Error(`Contenido ACF no encontrado para el slug: ${pageSlug}`);
        }
      } catch (err) {
        clearTimeout(timeoutId);
        
        // Loguear error de telemetría de forma no obstructiva
        let msg = err.message;
        if (err.name === 'AbortError') {
          msg = 'La solicitud a la API de WordPress excedió el límite de tiempo (Timeout de 3s).';
        }
        console.warn(`[PRISMA TELEMETRÍA] Cargando contenido de fallback. Motivo: ${msg}`);
        
        setError(msg);
        setWpData(defaultContent.acf);
        setIsFallback(true);
      } finally {
        setLoading(false);
      }
    };

    fetchWPContent();

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [pageSlug]);

  return { wpData, loading, error, isFallback };
}
