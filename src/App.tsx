import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ParticleBackground from './components/layout/ParticleBackground';
import Hero from './sections/hero/Hero';
import About from './sections/about/About';
import Projects from './sections/projects/Projects';
import Timeline from './sections/timeline/Timeline';
import Technologies from './sections/technologies/Technologies';
import Contact from './sections/contact/Contact';

export default function App() {
  return (
    <>
      <a className="skipLink" href="#contenido">Saltar al contenido</a>
      <ParticleBackground />
      <Header />
      <main id="contenido">
        <Hero />
        <About />
        <Projects />
        <Timeline />
        <Technologies />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
