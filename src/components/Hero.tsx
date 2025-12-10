import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center">
      {/* Background Image with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 transform transition-transform duration-500 hover:scale-105" 
        style={{ 
          backgroundImage: "url('https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')",
          backgroundPosition: "center 30%"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 mt-16">
        <div className="max-w-xl">
          <div className="animate-bounce-slow">
            <span className="inline-block py-1 px-3 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black text-sm font-semibold mb-4 shadow-lg">
              Hot & Fresh Deals 🔥
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in">
            Welcome to
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">
              PizzaMania
            </span>
          </h1>
          <p className="text-lg text-white/90 mb-8 leading-relaxed">
            Experience the magic of authentic Italian flavors, handcrafted with passion and 
            served with love. Every bite tells a story of tradition and excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#menu" 
              className="group bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center"
            >
              Order Now
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#locations" 
              className="relative overflow-hidden bg-transparent border-2 border-white text-white hover:text-red-600 font-bold py-4 px-8 rounded-lg transition-all duration-300 group flex items-center justify-center"
            >
              <span className="absolute inset-0 w-full h-full bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
              <span className="relative">Find Nearest Location</span>
            </a>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute right-10 top-1/3 animate-float hidden lg:block">
        <img 
          src="https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg?auto=compress&cs=tinysrgb&w=300" 
          alt="Pizza" 
          className="w-32 h-32 rounded-full object-cover shadow-2xl transform hover:rotate-12 transition-transform duration-300"
        />
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce flex flex-col items-center">
          <span className="text-white text-sm mb-2">Scroll to Explore</span>
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;