import logoImg from '../../assets/logo-white.svg';

/**
 * Preloader global de entrada
 * @param {{ show: boolean }} props
 */
export default function Preloader({ show }) {
  return (
    <div 
      className={`preloader-overlay ${!show ? 'hidden' : ''}`} 
      aria-hidden="true" 
      style={{ zIndex: 999999 }}
    >
      <div className="preloader-box">
        <img 
          className="preloader-img" 
          src={logoImg} 
          alt="Cargando Prisma Consulting..." 
        />
      </div>
    </div>
  );
}
