import { useState } from 'react';
import { Utensils, Printer, Coffee, Clock, Receipt } from 'lucide-react';

const RestaurantPOS = () => {
  const [activeTab, setActiveTab] = useState('dine-in');

  const tables = [
    { id: 1, status: 'occupied', capacity: 4, order: '$45.00', time: '45m' },
    { id: 2, status: 'free', capacity: 2, order: '', time: '' },
    { id: 3, status: 'occupied', capacity: 6, order: '$120.50', time: '1h 15m' },
    { id: 4, status: 'reserved', capacity: 4, order: '', time: '' },
    { id: 5, status: 'free', capacity: 2, order: '', time: '' },
    { id: 6, status: 'occupied', capacity: 8, order: '$210.00', time: '20m' },
  ];

  const takeaways = [
    { id: 101, name: 'John Doe', items: 3, total: '$32.50', status: 'preparing' },
    { id: 102, name: 'Sarah Smith', items: 1, total: '$8.00', status: 'ready' },
    { id: 103, name: 'Mike J.', items: 5, total: '$64.90', status: 'waiting' },
  ];

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-2xl flex flex-col h-[600px]">
      <div className="bg-slate-800 p-4 border-b border-slate-700 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Utensils className="text-orange-400" />
          Restaurant POS
        </h3>
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveTab('dine-in')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${activeTab === 'dine-in' ? 'bg-orange-500 text-white' : 'bg-slate-900 text-slate-400 border border-slate-700 hover:text-white'}`}
          >
            Dine-In
          </button>
          <button 
            onClick={() => setActiveTab('takeaway')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'takeaway' ? 'bg-orange-500 text-white' : 'bg-slate-900 text-slate-400 border border-slate-700 hover:text-white'}`}
          >
            <Coffee size={14} /> Takeaway
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: Dynamic content based on tab */}
        <div className="flex-1 p-6 bg-slate-900 overflow-y-auto">
          {activeTab === 'dine-in' ? (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-white font-medium">Floor Map</h4>
                <div className="flex gap-4 text-xs">
                  <span className="flex items-center gap-1 text-slate-400"><div className="w-3 h-3 rounded-full bg-slate-700"></div> Free</span>
                  <span className="flex items-center gap-1 text-slate-400"><div className="w-3 h-3 rounded-full bg-orange-500"></div> Occupied</span>
                  <span className="flex items-center gap-1 text-slate-400"><div className="w-3 h-3 rounded-full bg-blue-500"></div> Reserved</span>
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {tables.map((table) => (
                  <div 
                    key={table.id} 
                    className={`relative p-4 rounded-xl border-2 transition-all cursor-pointer hover:scale-[1.02] ${
                      table.status === 'occupied' ? 'bg-orange-500/10 border-orange-500/50 hover:bg-orange-500/20' : 
                      table.status === 'reserved' ? 'bg-blue-500/10 border-blue-500/50 hover:bg-blue-500/20' : 
                      'bg-slate-800 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xl font-bold text-white">T-{table.id}</span>
                      <span className="text-xs text-slate-400 bg-slate-900 px-2 py-1 rounded-md border border-slate-700">
                        {table.capacity} Seats
                      </span>
                    </div>
                    {table.status === 'occupied' && (
                      <div className="mt-4 space-y-1">
                        <div className="text-sm font-medium text-orange-400">{table.order}</div>
                        <div className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock size={12} /> {table.time}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <h4 className="text-white font-medium mb-6">Active Queue</h4>
              <div className="space-y-4">
                {takeaways.map((order) => (
                  <div key={order.id} className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-slate-900 w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg text-white border border-slate-700">
                        #{order.id}
                      </div>
                      <div>
                        <div className="text-white font-medium">{order.name}</div>
                        <div className="text-sm text-slate-400">{order.items} items • {order.total}</div>
                      </div>
                    </div>
                    <div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                        order.status === 'ready' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        order.status === 'preparing' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                        'bg-slate-700/50 text-slate-300 border-slate-600'
                      }`}>
                        {order.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Action Panel */}
        <div className="w-80 bg-slate-800/50 border-l border-slate-700 p-6 flex flex-col justify-between">
          <div>
            <h4 className="text-white font-medium mb-4 flex items-center gap-2 border-b border-slate-700 pb-2">
              <Receipt size={18} /> Quick Actions
            </h4>
            <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 mb-4">
              <div className="text-xs text-slate-400 mb-1">Current Selection</div>
              <div className="text-lg text-white font-medium mb-4">
                {activeTab === 'dine-in' ? 'Table 3 (Occupied)' : 'Order #101'}
              </div>
              <div className="space-y-2">
                <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm rounded transition-colors border border-slate-600">
                  View Order Details
                </button>
                <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm rounded transition-colors border border-slate-600">
                  Add Items
                </button>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <button className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white rounded-lg font-medium flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(234,88,12,0.3)] transition-all">
              <Printer size={18} /> Print Token
            </button>
            <button className="w-full py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium flex items-center justify-center gap-2 border border-slate-600 transition-all">
              <Receipt size={18} /> Print Final Receipt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantPOS;
