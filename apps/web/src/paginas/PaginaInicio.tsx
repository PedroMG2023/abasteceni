import { useSalud, type EstadoServicio } from '../hooks/useSalud';

const TEXTO_ESTADO: Record<EstadoServicio, string> = {
  consultando: 'consultando…',
  operativo: 'operativo',
  'sin-respuesta': 'sin respuesta',
};

// Vista inicial (capa 1). Solo renderiza: el estado lo provee el hook.
export function PaginaInicio() {
  const estado = useSalud();
  return (
    <main className="pagina-inicio">
      <section className="presentacion" aria-labelledby="titulo-inicio">
        <div className="presentacion-contenido">
          <p className="etiqueta">Conectamos el comercio nicaragüense</p>
          <h1 id="titulo-inicio">AbasteceNi</h1>
          <p className="presentacion-texto">
            Plataforma B2B para encontrar proveedores, comparar oportunidades y hacer crecer los negocios locales.
          </p>
          <div className="presentacion-acciones">
            <a className="boton boton-principal" href="#/registro">Registrar mi cuenta</a>
            <a className="boton boton-secundario" href="#/sesion">Acceder a mi cuenta</a>
          </div>
        </div>
        <div className="estado-servicio" role="status">
          <span className={`indicador indicador-${estado}`} aria-hidden="true"></span>
          <span>Estado del servicio: {TEXTO_ESTADO[estado]}</span>
        </div>
      </section>

      <section className="beneficios" aria-label="Cómo funciona AbasteceNi">
        <article>
          <span className="beneficio-numero" aria-hidden="true">01</span>
          <h2>Crea tu perfil</h2>
          <p>Registra los datos comerciales y carga la documentación legal requerida.</p>
        </article>
        <article>
          <span className="beneficio-numero" aria-hidden="true">02</span>
          <h2>Espera la validación</h2>
          <p>El equipo administrativo revisará la solicitud y notificará su decisión.</p>
        </article>
        <article>
          <span className="beneficio-numero" aria-hidden="true">03</span>
          <h2>Conecta con el mercado</h2>
          <p>Accede a nuevas oportunidades de abastecimiento y distribución.</p>
        </article>
      </section>
    </main>
  );
}
