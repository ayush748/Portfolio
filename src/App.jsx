import { Suspense, lazy } from 'react';
import './styles/globals.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import CP from './components/CP';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThreeBackground from './components/three/ThreeBackground';

export default function App() {
  return (
    <>
      <ThreeBackground />
      <div id="app-root">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <CP />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
