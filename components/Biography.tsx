import React from 'react';

export const Biography: React.FC = () => {
  return (
    <section className="min-h-screen bg-[#f5f5f0] flex items-center justify-center py-20 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-24">
        
        <div className="w-full md:w-1/2 relative">
          <div className="aspect-[3/4] w-full relative z-10">
             <img 
               src="https://picsum.photos/seed/artist_portrait/600/800" 
               alt="Evelyn Voss" 
               className="w-full h-full object-cover grayscale contrast-125 shadow-2xl"
             />
          </div>
          <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-charcoal z-0 hidden md:block"></div>
        </div>

        <div className="w-full md:w-1/2 space-y-8">
           <h2 className="font-serif text-5xl md:text-7xl text-charcoal">The Artist</h2>
           <h3 className="font-script text-3xl text-gold">Evelyn Voss</h3>
           
           <div className="space-y-6 text-lg text-gray-700 font-light leading-relaxed">
             <p>
               Born in the misty hills of the Pacific Northwest, Evelyn Voss has always been obsessed with the spaces between things—the silence between notes, the shadow between trees, and the moment before a wave breaks.
             </p>
             <p>
               Educated in Florence but radicalized by the modernists of New York, her work attempts to bridge the gap between classical technique and contemporary abstraction. She works primarily in oil and mixed media, often incorporating organic materials found during her long solitary walks.
             </p>
             <p>
               "I do not paint to document the world," Voss famously said in her 2022 manifesto. "I paint to document the way the world feels when no one is looking at it."
             </p>
           </div>

           <div className="pt-8 grid grid-cols-2 gap-8">
              <div>
                <h4 className="uppercase tracking-widest text-xs font-bold mb-2">Exhibitions</h4>
                <ul className="text-sm space-y-1 text-gray-600">
                  <li>2023 - The Void, Berlin</li>
                  <li>2022 - Echoes, MoMA PS1</li>
                  <li>2020 - Solitude, Tokyo</li>
                </ul>
              </div>
              <div>
                <h4 className="uppercase tracking-widest text-xs font-bold mb-2">Representation</h4>
                <ul className="text-sm space-y-1 text-gray-600">
                  <li>Galerie Lumière, Paris</li>
                  <li>Highline Art, New York</li>
                </ul>
              </div>
           </div>
        </div>

      </div>
    </section>
  );
};