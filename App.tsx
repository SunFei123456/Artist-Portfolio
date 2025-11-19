import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { SketchCritique } from './components/SketchCritique';
import { Biography } from './components/Biography';
import { Contact } from './components/Contact';
import { AnimatePresence, motion } from 'framer-motion';

export enum View {
  HERO = 'HERO',
  GALLERY = 'GALLERY',
  CRITIQUE = 'CRITIQUE',
  BIO = 'BIO',
  CONTACT = 'CONTACT'
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HERO);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case View.HERO:
        return <Hero key="hero" onViewChange={setCurrentView} />;
      case View.GALLERY:
        return <Gallery key="gallery" />;
      case View.CRITIQUE:
        return <SketchCritique key="critique" />;
      case View.BIO:
        return <Biography key="bio" />;
      case View.CONTACT:
        return <Contact key="contact" />;
      default:
        return <Hero onViewChange={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen relative font-sans text-charcoal selection:bg-gold selection:text-white overflow-x-hidden">
      <Navigation 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        isScrolled={isScrolled}
      />
      
      <main className="pt-20 min-h-screen flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex-grow"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="py-8 text-center text-xs text-gray-500 uppercase tracking-widest border-t border-gray-200 mt-auto">
        <p>&copy; {new Date().getFullYear()} Lumina Studio. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default App;