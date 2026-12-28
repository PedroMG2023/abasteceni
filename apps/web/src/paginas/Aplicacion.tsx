import { useRuta } from '../hooks/useRuta';
import { PaginaInicio } from './PaginaInicio';
import { PaginaInicioSesion } from './PaginaInicioSesion';
import { PaginaRegistro } from './PaginaRegistro';

// Estructura de la interfaz: navegación y página activa.
export function Aplicacion() {
  const ruta = useRuta();
  return (
    <>
      <header className="barra-superior">
        <nav className="navegacion" aria-label="Principal">
          <a className="marca" href="#/" aria-label="AbasteceNi - Inicio">
            <span className="marca-simbolo" aria-hidden="true">A</span>
            <span>AbasteceNi</span>
          </a>
          <div className="navegacion-enlaces">
            <a href="#/" aria-current={ruta === 'inicio' ? 'page' : undefined}>Inicio</a>
            <a href="#/registro" aria-current={ruta === 'registro' ? 'page' : undefined}>Registrar cuenta</a>
            <a className="navegacion-sesion" href="#/sesion" aria-current={ruta === 'sesion' ? 'page' : undefined}>Iniciar sesión</a>
          </div>
        </nav>
      </header>
      {ruta === 'registro' ? <PaginaRegistro /> : ruta === 'sesion' ? <PaginaInicioSesion /> : <PaginaInicio />}
    </>
  );
}
