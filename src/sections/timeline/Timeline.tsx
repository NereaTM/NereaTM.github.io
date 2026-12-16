import TimelineItem from './TimelineItem';
import { education, timeline, transferableSkills } from '../../data/timeline';

export default function Timeline() {
  return (
    <section id="trayectoria" className="container section" aria-labelledby="timeline-title">
      <p className="eyebrow">Trayectoria</p>
      <h2 id="timeline-title">Un camino hacia <em>el desarrollo.</em></h2>
      <p className="timeline-intro">Desde los 18 años he compaginado trabajo y estudios. Llego al desarrollo con experiencia en atención a clientes, coordinación de equipos y responsabilidad sobre los plazos.</p>
      <div className="timeline-experience">
        <h3>Mi experiencia laboral</h3>
        <ol className="timeline-list">
          {timeline.map(entry => <TimelineItem key={entry.organization} entry={entry} />)}
        </ol>
      </div>
      <details className="timeline-education">
        <summary>Mi formación</summary>
        <ul>
          {education.map(item => (
            <li key={item.title}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.school}</p>
              </div>
              <span>{item.dates}</span>
            </li>
          ))}
        </ul>
      </details>
      <div className="timeline-skills" aria-labelledby="timeline-skills-title">
        <h3 id="timeline-skills-title">Lo que aporto al equipo.</h3>
        <ul>
          {transferableSkills.map(skill => <li key={skill.title}>
            <h4>{skill.title}</h4>
            <p>{skill.description}</p>
          </li>)}
        </ul>
      </div>
    </section>
  );
}
