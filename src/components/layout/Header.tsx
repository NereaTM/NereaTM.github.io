import Navigation from './Navigation';
import logo from '../../assets/NTM.png';
import { useEffect, useRef, useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 901px)');
    const resetMenu = () => setMenuOpen(false);
    desktop.addEventListener('change', resetMenu);
    return () => desktop.removeEventListener('change', resetMenu);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [menuOpen]);

  return (
    <header className="site-header" ref={headerRef} onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }}>
      <div className="container header-inner">
        <a className="header-brand" href="#inicio" aria-label="Nerea Tomás, inicio" onClick={() => setMenuOpen(false)}>
          <img className="header-logo" src={logo} alt="" width={56} height={56} />
          <span className="header-brand-text">Nerea Tomás<span>.dev</span></span>
        </a>
        <button className="header-menu-toggle" type="button" ref={toggleRef} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setMenuOpen(current => !current)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? <path d="m6 6 12 12M6 18 18 6" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
        <Navigation open={menuOpen} onNavigate={() => setMenuOpen(false)} />
        <p className="sidebar-note"><span aria-hidden="true">{'{ / }'}</span>Full stack de perfil.<br />Backend de corazón.</p>
      </div>
    </header>
  );
}
