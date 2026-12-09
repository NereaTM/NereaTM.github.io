import { cvUrl, profile } from '../../data/profile';
import portrait from '../../assets/nerea-tomas.jpg';
import LinkIcon from '../../components/ui/LinkIcon';
export default function Hero() {
  return (
    <section className="container hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-content">
          <p className="hero-greeting">Hola, soy <em>{profile.name}.</em> <a className="hero-about-link" href="#sobre-mi">Conóceme</a></p>
          <h1 id="hero-title">Full Stack <br /><em>Developer Junior.</em></h1>
          <p className="hero-intro">
            Desarrollo aplicaciones de principio a fin: frontend, backend, bases
            de datos y despliegue. Mi punto fuerte es el backend con Java y Spring
            Boot y la arquitectura de aplicaciones, conectando las piezas y
            construyendo soluciones mantenibles.
          </p>
          <div className="hero-actions">
            <a className="button" href="#proyectos">Explora mis proyectos</a>
            <a className="button secondary" href={cvUrl} download="Nerea-Tomas-Martin-CV.pdf">
              Descargar CV <LinkIcon kind="download" />
            </a>
          </div>
        </div>
        <div className="hero-portrait-composition">
          <span className="hero-photo-index" aria-hidden="true">01 / detrás del código</span>
          <div className="hero-portrait-frame">
            <img
              className="hero-portrait"
              src={portrait}
              alt={profile.name}
              width={800}
              height={1067}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <p className="hero-photo-note">Del primer boceto<br />al último endpoint<span aria-hidden="true">↗</span></p>
        </div>
      </div>
      <div className="hero-stack-path" aria-label="Áreas de desarrollo"><span>Frontend</span><span aria-hidden="true">↔</span><strong>Backend</strong><span aria-hidden="true">↔</span><span>Datos</span><span aria-hidden="true">↔</span><span>Despliegue</span></div>
    </section>
  );
}
