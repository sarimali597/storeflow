import { ArrowRight, Code, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-slate-900 pt-32 pb-20 lg:pt-48 lg:pb-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500 to-transparent blur-[100px]"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 mb-8 backdrop-blur-sm">
          <Zap size={16} className="text-blue-400" />
          <span className="text-sm font-medium text-slate-300">Next-Gen Software Development</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Custom Software Solutions <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Built on Demand
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          A Store Flow provides world-class Point of Sale (POS) Systems, Learning Management Systems (LMS), and bespoke Business Websites tailored to your unique global requirements.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#services" className="px-8 py-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(37,99,235,0.3)]">
            Explore Our Solutions
            <ArrowRight size={20} />
          </a>
          <a href="#contact" className="px-8 py-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold flex items-center gap-2 transition-all border border-slate-700 hover:border-slate-600">
            <Code size={20} />
            Start a Project
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
