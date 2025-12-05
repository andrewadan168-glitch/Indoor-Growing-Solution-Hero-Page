import React from 'react';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-trolDark">
      {/* Background Image Placeholder */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60 transition-transform duration-[20s] hover:scale-105"
        style={{ backgroundImage: `url('https://picsum.photos/id/112/1920/1080')` }} 
      ></div>
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

      <div className="relative z-10 text-center max-w-4xl px-6">
        <h2 className="text-trolGreen-400 font-medium tracking-[0.2em] text-sm md:text-base mb-6 animate-fade-in-up">
          INDOOR GROWING SOLUTION
        </h2>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight mb-8 leading-tight">
          All-in-One <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
            Eco System
          </span>
        </h1>
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          The comprehensive platform for professional cultivation. Seamlessly integrate climate, irrigation, and lighting into one centralized command center for maximum yield and simplified management.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#hydro-x" className="px-8 py-4 bg-trolGreen-600 text-black font-semibold rounded-full hover:bg-trolGreen-500 transition-all transform hover:-translate-y-1">
            Explore Systems
          </a>
          <button onClick={() => document.getElementById('ai-chat-trigger')?.click()} className="px-8 py-4 border border-white/20 bg-white/5 backdrop-blur-sm text-white font-semibold rounded-full hover:bg-white/10 transition-all">
            Ask AI Assistant
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50 animate-bounce">
        <ArrowDown size={32} />
      </div>
    </div>
  );
};