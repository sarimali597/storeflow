import { useState } from 'react';
import { ShoppingCart, ScanLine, Plus, Minus, Trash2, Tag, Box } from 'lucide-react';

const RetailPOS = () => {
  const [cart, setCart] = useState([
    { id: 1, name: 'Wireless Headphones', price: 129.99, qty: 1, stock: 15 },
    { id: 2, name: 'USB-C Cable', price: 14.99, qty: 2, stock: 50 },
  ]);

  const [barcode, setBarcode] = useState('');

  const updateQty = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + change);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-2xl">
      <div className="bg-slate-800 p-4 border-b border-slate-700 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <ScanLine className="text-blue-400" />
          Retail Superstore POS
        </h3>
        <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-700">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          System Online
        </div>
      </div>
      
      <div className="flex flex-col lg:flex-row h-[500px]">
        <div className="flex-1 p-6 flex flex-col border-r border-slate-700">
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <ScanLine className="h-5 w-5 text-slate-500" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-slate-600 rounded-lg bg-slate-800 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="Scan barcode or enter item code..."
              value={barcode}
              onChange={(e) => setBarcode(e.target.value)}
            />
            <button className="absolute inset-y-2 right-2 bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-md text-sm font-medium transition-colors">
              Add
            </button>
          </div>

          <div className="flex-1 overflow-auto -mx-2 px-2">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="text-xs text-slate-400 uppercase bg-slate-800/50 sticky top-0 backdrop-blur-sm">
                <tr>
                  <th className="px-4 py-3 rounded-tl-lg">Item</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3 text-right rounded-tr-lg">Action</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                    <td className="px-4 py-4 font-medium text-white flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-slate-800 flex items-center justify-center border border-slate-700">
                        <Tag size={16} className="text-slate-400" />
                      </div>
                      <div>
                        {item.name}
                        <div className="text-xs text-slate-500 font-normal">Stock: {item.stock}</div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-lg w-max p-1">
                        <button onClick={() => updateQty(item.id, -1)} className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-white transition-colors">
                          <Minus size={14} />
                        </button>
                        <span className="w-6 text-center font-medium text-white">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-white transition-colors">
                          <Plus size={14} />
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-4">${(item.price * item.qty).toFixed(2)}</td>
                    <td className="px-4 py-4 text-right">
                      <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-300 p-2 hover:bg-red-400/10 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="w-full lg:w-80 bg-slate-800/50 p-6 flex flex-col justify-between">
          <div>
            <h4 className="text-slate-300 font-medium mb-4 flex items-center gap-2 border-b border-slate-700 pb-2">
              <ShoppingCart size={18} /> Order Summary
            </h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (8%)</span>
                <span className="text-white">${(total * 0.08).toFixed(2)}</span>
              </div>
              <div className="border-t border-slate-700 pt-3 mt-3 flex justify-between items-end">
                <span className="text-base text-slate-300 font-medium">Total</span>
                <span className="text-3xl font-bold text-white text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                  ${(total * 1.08).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3 mt-6">
            <button className="w-full py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-colors border border-slate-600">
              <Box size={18} /> Manage Stock
            </button>
            <button className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold text-lg shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98]">
              Generate Invoice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RetailPOS;
