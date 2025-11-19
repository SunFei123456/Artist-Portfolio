import React, { useState } from 'react';
import { Artwork } from '../types';
import { X, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { generatePoeticDescription } from '../services/geminiService';

// Mock Data
const ARTWORKS: Artwork[] = [
  { id: '1', title: 'Silence of Morning', year: '2023', medium: 'Oil on Canvas', imageUrl: 'https://picsum.photos/seed/art1/800/1000', width: 800, height: 1000, description: '' },
  { id: '2', title: 'Fractured Time', year: '2024', medium: 'Mixed Media', imageUrl: 'https://picsum.photos/seed/art2/800/600', width: 800, height: 600, description: '' },
  { id: '3', title: 'Urban Decay', year: '2022', medium: 'Acrylic', imageUrl: 'https://picsum.photos/seed/art3/800/800', width: 800, height: 800, description: '' },
  { id: '4', title: 'Ethereal Whispers', year: '2023', medium: 'Charcoal & Gold Leaf', imageUrl: 'https://picsum.photos/seed/art4/600/900', width: 600, height: 900, description: '' },
  { id: '5', title: 'The Long Wait', year: '2021', medium: 'Oil on Wood', imageUrl: 'https://picsum.photos/seed/art5/900/600', width: 900, height: 600, description: '' },
  { id: '6', title: 'Chromatic Dreams', year: '2024', medium: 'Digital Print', imageUrl: 'https://picsum.photos/seed/art6/700/700', width: 700, height: 700, description: '' },
];

export const Gallery: React.FC = () => {
  const [selectedArt, setSelectedArt] = useState<Artwork | null>(null);
  const [aiDescription, setAiDescription] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState(false);

  const handleSelect = async (art: Artwork) => {
    setSelectedArt(art);
    setAiDescription(""); // Reset
    setLoadingAi(true);
    // Fetch AI description
    const desc = await generatePoeticDescription(art.title, art.medium);
    setAiDescription(desc);
    setLoadingAi(false);
  };

  return (
    <section className="px-4 md:px-12 py-12 min-h-screen bg-[#f5f5f0]">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-4xl mb-12 text-center text-charcoal">Selected Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTWORKS.map((art, index) => (
            <motion.div
              key={art.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="group cursor-pointer relative"
              onClick={() => handleSelect(art)}
            >
              <div className="overflow-hidden shadow-md bg-white p-2">
                <div className="relative overflow-hidden aspect-w-1 aspect-h-1">
                   <img 
                    src={art.imageUrl} 
                    alt={art.title} 
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0"
                  />
                </div>
                <div className="pt-4 pb-2 px-2">
                  <h3 className="font-serif text-lg">{art.title}</h3>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">{art.medium}, {art.year}</p>
                </div>
              </div>
              
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                 <div className="bg-white/90 p-3 rounded-full shadow-lg">
                    <Maximize2 size={20} className="text-charcoal" />
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedArt && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-white/95 backdrop-blur-md p-4 md:p-8"
          >
            <button 
              onClick={() => setSelectedArt(null)}
              className="absolute top-6 right-6 p-2 text-charcoal hover:text-gold transition-colors"
            >
              <X size={32} />
            </button>

            <div className="flex flex-col md:flex-row gap-8 md:gap-16 max-w-6xl w-full h-full md:h-auto overflow-y-auto md:overflow-visible items-center">
              <motion.div 
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 className="w-full md:w-1/2"
              >
                <img 
                  src={selectedArt.imageUrl} 
                  alt={selectedArt.title} 
                  className="w-full h-auto shadow-2xl max-h-[80vh] object-contain bg-white p-4"
                />
              </motion.div>

              <motion.div 
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: 0.2 }}
                 className="w-full md:w-1/2 space-y-6"
              >
                <div>
                  <h2 className="font-serif text-4xl md:text-5xl mb-2">{selectedArt.title}</h2>
                  <p className="text-gold font-serif italic text-xl">{selectedArt.year}</p>
                </div>
                
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-widest text-gray-500">Medium</p>
                  <p className="text-lg">{selectedArt.medium}</p>
                </div>

                <div className="border-l-2 border-gold pl-6 py-2 my-8 bg-stone/50 rounded-r-lg">
                   <p className="text-xs uppercase tracking-widest text-gold mb-2">The Muse's Interpretation</p>
                   {loadingAi ? (
                     <div className="flex items-center gap-2 text-gray-400 italic">
                        <span className="animate-pulse">Consulting the spirits...</span>
                     </div>
                   ) : (
                     <p className="font-serif text-lg leading-relaxed italic text-gray-700">
                       "{aiDescription}"
                     </p>
                   )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};