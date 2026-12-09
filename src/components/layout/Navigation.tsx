import { useEffect, useState } from 'react';
import { profile } from '../../data/profile';
import LinkIcon from '../ui/LinkIcon';

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#trayectoria', label: 'Trayectoria' },
  { href: '#tecnologias', label: 'Tecnologías' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navigation({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  const [active, setActive] = useState('#inicio');

  useEffect(() => {
    const updateSection = () => {
      let current = '#inicio';
      for (const link of links) {
        const section = document.querySelector(link.href);
        if (section && section.getBoundingClientRect().top <= window.innerHeight * .35) current = link.href;
      }
      if (window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2) {
        current = links[links.length - 1].href;
      }
      setActive(current);
    };
    updateSection();
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', updateSection);
    return () => {
      window.removeEventListener('scroll', updateSection);
      window.removeEventListener('resize', updateSection);
    };
  }, []);

  return (
    <nav id="main-navigation" aria-label="Navegación principal" className="header-nav" data-open={open}>
      {links.map((link, index) => <a key={link.href} href={link.href} aria-current={active === link.href ? 'location' : undefined} onClick={onNavigate}><span className="nav-number" aria-hidden="true">{String(index).padStart(2, '0')}</span>{link.label}</a>)}
      <a
        href={profile.github}
        className="nav-github"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub (se abre en otra pestaña)"
        onClick={onNavigate}
      >
        GitHub <LinkIcon kind="external" />
      </a>
    </nav>
  );
}
