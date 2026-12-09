import type { TimelineEntry } from '../../types/timeline';

export default function TimelineItem({ entry }: { entry: TimelineEntry }) {
  return (
    <li className="timeline-item">
      <p className="timeline-item-date">{entry.start} – {entry.end}</p>
      <div className="timeline-item-content">
        <p className="eyebrow">{entry.organization}</p>
        <h4>{entry.role}</h4>
        <p className="timeline-item-description">{entry.description}</p>
      </div>
    </li>
  );
}
