import { useState } from 'react';
import { fanCollectorCaseStudy as study } from '../../../data/fanCollectorCaseStudy';

export default function FanCollectorModel() {
  const [selectedId, setSelectedId] = useState('membership');
  const selected = study.entities.find(entity => entity.id === selectedId)!;
  return (
    <div className="fc-model-explorer">
      <div className="fc-entity-buttons" role="group" aria-label="Entidades del modelo relacional">
        {study.entities.map(entity => (
          <button type="button" key={entity.id} aria-pressed={entity.id === selectedId} aria-controls="fc-entity-detail" onClick={() => setSelectedId(entity.id)}>{entity.title}</button>
        ))}
      </div>
      <div className="fc-entity-detail" id="fc-entity-detail" aria-live="polite">
        <h4>{selected.title}</h4>
        <p>{selected.description}</p>
        <ul>{selected.fields.map(field => <li key={field}>{field}</li>)}</ul>
        <p className="fc-relation">{selected.relation}</p>
        <p className="fc-source">Implementación: <code>{selected.evidence}</code></p>
      </div>
    </div>
  );
}
