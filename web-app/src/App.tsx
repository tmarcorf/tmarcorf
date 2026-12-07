import './App.css';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Courses } from './components/Courses';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Analytics } from '@vercel/analytics/react';

const navSections = [
  { id: 'about', label: 'Sobre' },
  { id: 'skills', label: 'Habilidades' },
  { id: 'experience', label: 'Experiência' },
  { id: 'education', label: 'Formação' },
  { id: 'courses', label: 'Cursos' },
  { id: 'contact', label: 'Contato' },
];

function App() {
  return (
    <>
      <Nav sections={navSections} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Courses />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  );
}

export default App;
