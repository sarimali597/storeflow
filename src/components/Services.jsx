import { useState } from 'react';
import { BookOpen, Globe, MonitorSmartphone, ExternalLink, Code2 } from 'lucide-react';
import RetailPOS from './RetailPOS';
import RestaurantPOS from './RestaurantPOS';
import WholesalePOS from './WholesalePOS';

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('pos');
  const [activePosType, setActivePosType] = useState('retail');

  return (
    <section id="services" className="py-24 bg-slate-950 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Our Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Services</span>
          </h2>
          <p className="text-slate-400 text-lg">
            From powerful e-learning platforms to high-volume point of sale systems, we build enterprise-grade software ready for your unique operational needs.
          </p>
        </div>

        {/* Main Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button 
            onClick={() => setActiveCategory('web')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeCategory === 'web' 
                ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]' 
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
            }`}
          >
            <Globe size={20} /> Web Development
          </button>
          <button 
            onClick={() => setActiveCategory('lms')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeCategory === 'lms' 
                ? 'bg-emerald-600 text-white shadow-[0_0_20px_rgba(5,150,105,0.3)]' 
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
            }`}
          >
            <BookOpen size={20} /> LMS Platforms
          </button>
          <button 
            onClick={() => setActiveCategory('pos')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeCategory === 'pos' 
                ? 'bg-purple-600 text-white shadow-[0_0_20px_rgba(147,51,234,0.3)]' 
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
            }`}
          >
            <MonitorSmartphone size={20} /> POS Systems
          </button>
        </div>

        {/* Content Area */}
        <div className="max-w-6xl mx-auto">
          {activeCategory === 'web' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 lg:p-12 text-center animate-fade-in shadow-2xl">
              <div className="w-20 h-20 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Code2 size={40} className="text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Custom Business Websites</h3>
              <p className="text-slate-400 max-w-2xl mx-auto mb-8">
                We craft stunning, highly-performant, and SEO-optimized web experiences tailored precisely to your brand's voice and your users' needs. From corporate portals to dynamic SaaS frontends.
              </p>
              <button className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold transition-all hover:scale-105">
                Launch Live Demo <ExternalLink size={18} />
              </button>
            </div>
          )}

          {activeCategory === 'lms' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 lg:p-12 text-center animate-fade-in shadow-2xl">
              <div className="w-20 h-20 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <BookOpen size={40} className="text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Learning Management Systems</h3>
              <p className="text-slate-400 max-w-2xl mx-auto mb-8">
                Empower your organization with scalable e-learning environments. Features include robust course builders, student progress tracking, interactive quizzes, and secure certification issuance.
              </p>
              <button className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-lg font-semibold transition-all hover:scale-105">
                Launch Live Demo <ExternalLink size={18} />
              </button>
            </div>
          )}

          {activeCategory === 'pos' && (
            <div className="animate-fade-in">
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                <button 
                  onClick={() => setActivePosType('retail')}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${activePosType === 'retail' ? 'bg-white text-slate-900' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                >
                  Retail / Superstore
                </button>
                <button 
                  onClick={() => setActivePosType('restaurant')}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${activePosType === 'restaurant' ? 'bg-white text-slate-900' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                >
                  Restaurant / Cafe
                </button>
                <button 
                  onClick={() => setActivePosType('wholesale')}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${activePosType === 'wholesale' ? 'bg-white text-slate-900' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                >
                  Wholesale / B2B
                </button>
              </div>

              <div className="transition-all duration-500">
                {activePosType === 'retail' && <RetailPOS />}
                {activePosType === 'restaurant' && <RestaurantPOS />}
                {activePosType === 'wholesale' && <WholesalePOS />}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Services;
