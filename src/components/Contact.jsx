import { useState } from 'react';
import { Send, MessageSquare, Phone } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    businessType: '',
    features: [],
    message: '',
    contactNumber: ''
  });

  const businessTypes = [
    'Retail Store',
    'Restaurant / Cafe',
    'Wholesale / B2B',
    'Educational Institution (LMS)',
    'Corporate / Agency (Web)',
    'Other'
  ];

  const featureOptions = [
    'Custom POS System',
    'Inventory Management',
    'E-commerce Integration',
    'Employee Tracking',
    'Analytics Dashboard',
    'Multi-branch Support'
  ];

  const handleFeatureToggle = (feature) => {
    if (formData.features.includes(feature)) {
      setFormData({
        ...formData,
        features: formData.features.filter(f => f !== feature)
      });
    } else {
      setFormData({
        ...formData,
        features: [...formData.features, feature]
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Format the message for WhatsApp
    const nl = '\n';
    let waMessage = `*New Lead from A Store Flow Website*${nl}${nl}`;
    
    if (formData.businessType) waMessage += `*Business Type:* ${formData.businessType}${nl}`;
    if (formData.contactNumber) waMessage += `*Contact Number:* ${formData.contactNumber}${nl}`;
    
    if (formData.features.length > 0) {
      waMessage += `${nl}*Required Features:*${nl}`;
      formData.features.forEach(f => {
        waMessage += `- ${f}${nl}`;
      });
    }
    
    if (formData.message) {
      waMessage += `${nl}*Custom Message:*${nl}${formData.message}${nl}`;
    }

    const targetNumber = '923156843524';
    const encodedMessage = encodeURIComponent(waMessage);
    const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodedMessage}`;
    
    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-slate-800 rounded-3xl overflow-hidden shadow-2xl border border-slate-700 flex flex-col md:flex-row">
          
          {/* Left Panel */}
          <div className="bg-gradient-to-br from-blue-600 to-emerald-600 p-10 md:w-2/5 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-bold mb-4">Let's Build It.</h3>
              <p className="text-blue-100 mb-8 opacity-90">
                Tell us about your business needs, and we'll craft the perfect software solution for you. Connect directly with our lead developers.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-blue-100">
                <MessageSquare size={20} className="text-emerald-300" />
                <span>Instant WhatsApp Reply</span>
              </div>
              <div className="flex items-center gap-3 text-blue-100">
                <Phone size={20} className="text-emerald-300" />
                <span>+92 315 6843524</span>
              </div>
            </div>
          </div>

          {/* Right Panel - Form */}
          <div className="p-10 md:w-3/5 bg-slate-800">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Business Type</label>
                <select 
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                  value={formData.businessType}
                  onChange={(e) => setFormData({...formData, businessType: e.target.value})}
                  required
                >
                  <option value="" disabled>Select your industry...</option>
                  {businessTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-3">On-Demand Features</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {featureOptions.map(feature => (
                    <label key={feature} className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${formData.features.includes(feature) ? 'bg-blue-500 border-blue-500' : 'border-slate-600 bg-slate-900 group-hover:border-blue-400'}`}>
                        {formData.features.includes(feature) && <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>}
                      </div>
                      <span className="text-slate-400 group-hover:text-slate-300 text-sm">{feature}</span>
                      <input 
                        type="checkbox" 
                        className="hidden" 
                        checked={formData.features.includes(feature)}
                        onChange={() => handleFeatureToggle(feature)}
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Contact Number</label>
                <input 
                  type="tel" 
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.contactNumber}
                  onChange={(e) => setFormData({...formData, contactNumber: e.target.value})}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Project Details</label>
                <textarea 
                  rows="4"
                  placeholder="Tell us a bit more about what you need..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] shadow-[0_0_20px_rgba(37,211,102,0.3)]"
              >
                <Send size={20} />
                Send via WhatsApp
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
