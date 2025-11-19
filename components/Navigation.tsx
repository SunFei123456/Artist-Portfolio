import React from 'react';
import { NavProps } from '../types';
import { View } from '../App';
import { Palette, Wind, User, Mail, Eye } from 'lucide-react';

export const Navigation: React.FC<NavProps> = ({ currentView, setCurrentView, isScrolled }) => {
  
  const navItems = [
    { id: View.GALLERY, label: 'Gallery', icon: <Palette size={16} /> },
    { id: View.CRITIQUE, label: 'The Muse', icon: <Eye size={16} /> },
    { id: View.BIO, label: 'Biography', icon: <User size={16} /> },
    { id: View.CONTACT, label: 'Contact', icon: <Mail size={16} /> },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out px-6 md:px-12 py-4 flex justify-between items-center ${
        isScrolled ? 'bg-stone/90 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
    >
      <div 
        className="font-serif text-2xl md:text-3xl tracking-widest cursor-pointer flex items-center gap-2"
        onClick={() => setCurrentView(View.HERO)}
      >
        <span className="font-bold">LUMINA</span>
      </div>

      <div className="hidden md:flex gap-8 items-center">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`flex items-center gap-2 text-sm uppercase tracking-widest transition-all duration-300 hover:text-gold ${
              currentView === item.id ? 'text-gold border-b border-gold pb-1' : 'text-charcoal'
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      {/* Mobile Menu Button (simplified for this demo) */}
      <div className="md:hidden flex gap-4">
         {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`p-2 rounded-full ${currentView === item.id ? 'bg-gold text-white' : 'text-charcoal'}`}
            aria-label={item.label}
          >
            {item.icon}
          </button>
        ))}
      </div>
    </nav>
  );
};