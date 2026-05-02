import { useState } from 'react';
import { Truck, PackagePlus, Users, DollarSign, ArrowUpRight, ArrowDownRight, FileText } from 'lucide-react';

const WholesalePOS = () => {
  const vendors = [
    { id: 1, name: 'Global Tech Supplies', due: 45000, status: 'overdue' },
    { id: 2, name: 'Mega Electronics Inc', due: 12500, status: 'pending' },
    { id: 3, name: 'Prime Manufacturing', due: 8900, status: 'cleared' },
  ];

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-2xl flex flex-col h-[600px]">
      <div className="bg-slate-800 p-4 border-b border-slate-700 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Truck className="text-indigo-400" />
          B2B Wholesale Dashboard
        </h3>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-slate-400">Today's Volume: <span className="text-white font-semibold">14,500 Units</span></span>
          <span className="bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full border border-indigo-500/20">Syncing...</span>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Column - Batch Operations */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
              <div className="text-slate-400 text-sm mb-1">Monthly Revenue</div>
              <div className="text-2xl font-bold text-white flex items-center gap-2">
                $1.2M <ArrowUpRight size={18} className="text-emerald-400" />
              </div>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
              <div className="text-slate-400 text-sm mb-1">Pending Dues</div>
              <div className="text-2xl font-bold text-white flex items-center gap-2">
                $57.5K <ArrowDownRight size={18} className="text-orange-400" />
              </div>
            </div>
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
              <div className="text-slate-400 text-sm mb-1">Active Batches</div>
              <div className="text-2xl font-bold text-white">
                24
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
            <div className="p-4 border-b border-slate-700 flex justify-between items-center">
              <h4 className="text-white font-medium flex items-center gap-2">
                <PackagePlus size={18} className="text-indigo-400" /> Batch Stock Update
              </h4>
              <button className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded transition-colors">
                Import CSV
              </button>
            </div>
            <div className="p-4">
              <div className="flex gap-4 mb-4">
                <input 
                  type="text" 
                  placeholder="Batch ID..." 
                  className="bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 flex-1"
                />
                <input 
                  type="number" 
                  placeholder="Total Units" 
                  className="bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 w-32"
                />
                <button className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm transition-colors border border-slate-600">
                  Load
                </button>
              </div>
              <div className="h-32 flex items-center justify-center border-2 border-dashed border-slate-600 rounded-lg bg-slate-900/50">
                <div className="text-center">
                  <FileText className="mx-auto h-8 w-8 text-slate-500 mb-2" />
                  <span className="text-sm text-slate-400">Drag and drop manifest file or click to browse</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Vendors & Expenses */}
        <div className="space-y-6">
          <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden flex flex-col h-64">
            <div className="p-4 border-b border-slate-700 flex justify-between items-center">
              <h4 className="text-white font-medium flex items-center gap-2">
                <Users size={18} className="text-indigo-400" /> Vendor Dues
              </h4>
              <span className="text-xs text-slate-400">View All</span>
            </div>
            <div className="p-4 flex-1 overflow-auto space-y-3">
              {vendors.map(vendor => (
                <div key={vendor.id} className="flex justify-between items-center bg-slate-900 p-3 rounded-lg border border-slate-700">
                  <div>
                    <div className="text-sm font-medium text-white truncate w-32">{vendor.name}</div>
                    <div className={`text-xs ${
                      vendor.status === 'overdue' ? 'text-red-400' :
                      vendor.status === 'pending' ? 'text-orange-400' : 'text-emerald-400'
                    }`}>
                      {vendor.status.charAt(0).toUpperCase() + vendor.status.slice(1)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-white">${vendor.due.toLocaleString()}</div>
                    <button className="text-[10px] uppercase tracking-wider text-indigo-400 hover:text-indigo-300 mt-1">Pay Now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
            <div className="p-4 border-b border-slate-700">
              <h4 className="text-white font-medium flex items-center gap-2">
                <DollarSign size={18} className="text-indigo-400" /> Labor & Facilities
              </h4>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Warehouse Staff (Shift A)</span>
                  <span className="text-white">$4,200</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-1.5">
                  <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: '70%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Logistics & Fuel</span>
                  <span className="text-white">$8,500</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-1.5">
                  <div className="bg-orange-500 h-1.5 rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>
              <button className="w-full mt-2 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded text-sm transition-colors border border-slate-600">
                Log New Expense
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WholesalePOS;
