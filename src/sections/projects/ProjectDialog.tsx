import { useEffect, useId, useRef } from 'react';
import type { MouseEvent, ReactNode } from 'react';

interface ProjectDialogProps {
  name: string;
  category: string;
  onClose: () => void;
  children: ReactNode;
}

export default function ProjectDialog({ name, category, onClose, children }: ProjectDialogProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const startedOutside = useRef(false);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const overflow = document.body.style.overflow;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    element.showModal();
    document.body.style.overflow = 'hidden';
    title.current?.focus();
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, []);

  function isOutsideDialog(event: MouseEvent<HTMLDialogElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    return event.target === event.currentTarget && (
      event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom
    );
  }

  return (
    <dialog className="project-dialog" ref={dialog} aria-labelledby={titleId}
      onPointerDown={event => { startedOutside.current = isOutsideDialog(event); }}
      onClick={event => {
        if (startedOutside.current && isOutsideDialog(event)) event.currentTarget.close();
        startedOutside.current = false;
      }}
      onClose={() => {
      // Ignorar el cierre de limpieza si StrictMode ya ha reabierto el diálogo.
      if (!dialog.current?.open) onClose();
    }}>
      <header className="project-dialog-header">
        <div><p className="eyebrow">{category}</p><h2 id={titleId} ref={title} tabIndex={-1}>{name}</h2></div>
        <button className="project-dialog-close" type="button" onClick={() => dialog.current?.close()} aria-label={`Cerrar ${name} y volver al portfolio`}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg>Cerrar</button>
      </header>
      {children}
    </dialog>
  );
}
