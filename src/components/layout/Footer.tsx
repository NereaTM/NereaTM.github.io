import { profile } from '../../data/profile';

export default function Footer() {
  return (
    <footer className="container site-footer">
      <span>{profile.name} · Desarrollo de software</span>
      <a href="#inicio">Volver al inicio</a>
    </footer>
  );
}
