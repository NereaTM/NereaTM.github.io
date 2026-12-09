const icons = import.meta.glob<string>('../../assets/technologies/*.{svg,png}', { eager: true, query: '?url', import: 'default' });

export default function TechnologyIcon({ icon, wordmark }: { icon: string; wordmark?: boolean }) {
  const src = icons[`../../assets/technologies/${icon}.svg`] ?? icons[`../../assets/technologies/${icon}.png`];
  if (!src) return null;
  return <img className={wordmark ? 'technology-icon-wordmark' : undefined} src={src} alt="" width={36} height={36} loading="lazy" />;
}
