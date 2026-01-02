
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Consultation from './components/Consultation';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>
        <section id="services" className="py-20 bg-slate-50">
          <Services />
        </section>
        <section id="portfolio" className="py-20">
          <Portfolio />
        </section>
        <section id="about" className="py-20 bg-slate-900 text-white">
          <About />
        </section>
        <section id="consultation" className="py-20">
          <Consultation />
        </section>
        <section id="contact" className="py-20 bg-slate-50">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
