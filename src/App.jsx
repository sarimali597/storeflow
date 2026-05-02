import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Contact from './components/Contact';
import { Menu, Zap } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
              <Zap size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">A Store Flow</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Services</a>
            <a href="#contact" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Contact</a>
            <a href="#contact" className="bg-white text-slate-950 px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-50 transition-colors">
              Get Started
            </a>
          </div>

          <button className="md:hidden text-slate-300 hover:text-white">
            <Menu size={24} />
          </button>
        </div>
      </nav>

      <main>
        <Hero />
        <Services />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <span className="text-lg font-bold text-white">A Store Flow</span>
          </div>
          <p className="text-slate-500 text-sm mb-6">
            Custom Software Solutions Built on Demand. Serving businesses globally.
          </p>
          <div className="text-slate-600 text-xs">
            &copy; {new Date().getFullYear()} A Store Flow. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
