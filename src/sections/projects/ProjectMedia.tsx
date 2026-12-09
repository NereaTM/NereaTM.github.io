import type { ProjectMediaSlot } from '../../types/project';
import { resolveProjectImage } from '../../utils/projectMedia';

const images = import.meta.glob<string>('../../assets/projects/**/*.{webp,png,jpg,jpeg}', {
  eager: true, query: '?url', import: 'default',
});

export default function ProjectMedia({ slot }: { slot: ProjectMediaSlot }) {
  const src = resolveProjectImage(slot.key, images);
  if (!src) return null;

  return (
    <figure className="project-media">
      <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar: ${slot.title} (se abre en otra pestaña)`}>
        <img src={src} alt={slot.alt} width={1600} height={900} loading="lazy" />
      </a>
      <figcaption>{slot.title}</figcaption>
    </figure>
  );
}
