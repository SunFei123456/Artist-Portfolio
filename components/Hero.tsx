import React from 'react';
import { View } from '../App';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  onViewChange: (view: View) => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewChange }) => {
  return (
    <section className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/artistic_hero/1920/1080" 
          alt="Studio Background" 
          className="w-full h-full object-cover opacity-80 grayscale-[30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/30 to-[#f5f5f0]"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
            <h2 className="font-script text-4xl md:text-6xl text-charcoal/80 mb-4">
                Capturing the ephemeral
            </h2>
        </motion.div>
        
        <motion.h1 
          className="font-serif text-6xl md:text-8xl lg:text-9xl mb-8 text-charcoal tracking-tighter"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          EVELYN VOSS
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col md:flex-row gap-6 justify-center items-center mt-12"
        >
          <button 
            onClick={() => onViewChange(View.GALLERY)}
            className="group relative px-8 py-3 bg-charcoal text-white overflow-hidden transition-all hover:bg-gold"
          >
            <span className="relative z-10 flex items-center gap-2 uppercase tracking-widest text-sm">
              View Gallery <ArrowRight size={16} />
            </span>
          </button>
          
          <button 
             onClick={() => onViewChange(View.CRITIQUE)}
             className="uppercase tracking-widest text-sm border-b border-charcoal pb-1 hover:text-gold hover:border-gold transition-colors"
          >
            Consult The Muse (AI)
          </button>
        </motion.div>
      </div>
    </section>
  );
};