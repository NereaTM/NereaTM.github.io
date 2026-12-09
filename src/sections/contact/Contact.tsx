import { cvUrl, profile } from '../../data/profile';
import LinkIcon from '../../components/ui/LinkIcon';

export default function Contact() {
  return (
    <section id="contacto" className="container section contact" aria-labelledby="contact-title">
      <p className="eyebrow">Contacto</p>
      <div className="contact-layout">
        <div>
          <h2 id="contact-title">¿<em>Hablamos</em>?</h2>
          <p className="contact-intro">Escríbeme:</p>
          <ul className="contact-reasons">
            <li>Hablar de un proyecto.</li>
            <li>Resolver alguna duda.</li>
            <li>Compartir una oferta de trabajo.</li>
          </ul>
          <p className="contact-intro">Me encantará conocer tu propuesta.</p>
        </div>
        <div className="contact-card">
          <p className="contact-card-name">{profile.name}</p>
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="contact-links">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (se abre en otra pestaña)">LinkedIn <LinkIcon kind="external" /></a>
            <a href={cvUrl} download="Nerea-Tomas-Martin-CV.pdf">Descargar CV <LinkIcon kind="download" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
