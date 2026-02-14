
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Process } from './components/Process';
import { Features } from './components/Features';
import { Testimonials } from './components/Testimonials';
import { WorkerCTA } from './components/WorkerCTA';
import { FooterCTA } from './components/FooterCTA';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 flex flex-col selection:bg-kazilen-accent selection:text-white transition-colors duration-300">
      <Header />
      <main>
        <Hero />
        <Process />
        <Features />
        <Testimonials />
        <WorkerCTA />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
