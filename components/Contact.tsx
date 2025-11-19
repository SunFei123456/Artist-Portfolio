import React from 'react';

export const Contact: React.FC = () => {
  return (
    <section className="min-h-screen bg-charcoal text-stone flex items-center justify-center py-20 px-4">
       <div className="max-w-2xl w-full text-center">
          <h2 className="font-serif text-5xl mb-4 text-stone">Inquiries</h2>
          <p className="mb-12 text-gray-400 font-light">For commissions, exhibitions, or just to say hello.</p>
          
          <form className="space-y-6 text-left" onSubmit={(e) => e.preventDefault()}>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                   <label className="text-xs uppercase tracking-widest text-gold">Name</label>
                   <input type="text" className="w-full bg-transparent border-b border-gray-600 focus:border-gold outline-none py-2 transition-colors" placeholder="Jane Doe" />
                </div>
                <div className="space-y-2">
                   <label className="text-xs uppercase tracking-widest text-gold">Email</label>
                   <input type="email" className="w-full bg-transparent border-b border-gray-600 focus:border-gold outline-none py-2 transition-colors" placeholder="jane@example.com" />
                </div>
             </div>
             
             <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold">Subject</label>
                <input type="text" className="w-full bg-transparent border-b border-gray-600 focus:border-gold outline-none py-2 transition-colors" placeholder="Commission Inquiry" />
             </div>

             <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gold">Message</label>
                <textarea className="w-full bg-transparent border-b border-gray-600 focus:border-gold outline-none py-2 h-32 transition-colors resize-none" placeholder="Tell me about your vision..." />
             </div>

             <button className="w-full md:w-auto px-12 py-4 bg-stone text-charcoal hover:bg-gold hover:text-white transition-all uppercase tracking-widest font-bold mt-8">
                Send Message
             </button>
          </form>

          <div className="mt-20 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-center gap-8 md:gap-16 text-gray-500 text-sm">
             <div>
               <span className="block text-gold uppercase text-xs mb-1">Studio</span>
               123 Art District, Loft 4B<br/>New York, NY 10012
             </div>
             <div>
               <span className="block text-gold uppercase text-xs mb-1">Email</span>
               studio@evelynvoss.art
             </div>
             <div>
               <span className="block text-gold uppercase text-xs mb-1">Social</span>
               @evelynvoss.art
             </div>
          </div>
       </div>
    </section>
  );
};