import { transferableSkills } from '../../data/timeline';

export default function TransferableSkills() {
  return (
    <div className="timeline-skills" aria-labelledby="timeline-skills-title">
      <h3 id="timeline-skills-title">Lo que aporto al equipo.</h3>
      <ul>
        {transferableSkills.map(skill => <li key={skill.title}>
          <h4>{skill.title}</h4>
          <p>{skill.description}</p>
        </li>)}
      </ul>
    </div>
  );
}
