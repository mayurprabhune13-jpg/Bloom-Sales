'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const MOCK_PRODUCTS = [
  { id: '1', sku: 'SKU-001', name: 'Premium Tea 500g', price: 200, stock: 50 },
  { id: '2', sku: 'SKU-002', name: 'Coffee Powder 200g', price: 280, stock: 30 },
  { id: '3', sku: 'SKU-003', name: 'Biscuit Family Pack', price: 45, stock: 120 },
];

export default function OrderClient({ retailerId }: { retailerId: string }) {
  const router = useRouter();
  const [cart, setCart] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      const newCart = { ...prev };
      if (next === 0) delete newCart[id];
      else newCart[id] = next;
      return newCart;
    });
  };

  const totalValue = Object.entries(cart).reduce((total, [id, qty]) => {
    const product = MOCK_PRODUCTS.find(p => p.id === id);
    return total + (product?.price || 0) * qty;
  }, 0);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      alert('Order Placed Successfully!');
      router.push('/app');
    }, 1500);
  };

  return (
    <div className="space-y-6 flex flex-col h-full">
      <div className="flex items-center justify-between">
        <Link href={`/app/retailer/${retailerId}`} className="inline-flex items-center text-sm text-slate-400 hover:text-white transition-colors">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Back
        </Link>
        <span className="text-sm font-semibold text-white bg-slate-800 px-3 py-1 rounded-full border border-slate-700">Kirana King</span>
      </div>

      <h1 className="text-2xl font-bold text-white">Create Order</h1>

      <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-2xl p-4 flex items-start space-x-3">
        <div className="bg-blue-500/20 text-blue-400 p-2 rounded-lg shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        </div>
        <div>
          <h3 className="text-sm font-bold text-white">AI Suggestion</h3>
          <p className="text-xs text-slate-300 mt-1">Based on previous history, this retailer usually orders <span className="font-semibold text-blue-400">Premium Tea 500g</span> this week.</p>
        </div>
      </div>

      <div className="flex-1 space-y-4">
        {MOCK_PRODUCTS.map(product => (
          <div key={product.id} className="bg-slate-800 p-4 rounded-2xl border border-slate-700 flex items-center justify-between">
            <div>
              <p className="font-semibold text-white">{product.name}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-sm font-bold text-blue-400">₹{product.price}</span>
                <span className="text-xs text-slate-500 px-2 py-0.5 bg-slate-900 rounded">Stock: {product.stock}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 bg-slate-900 rounded-xl p-1 border border-slate-700/50">
              <button onClick={() => updateQuantity(product.id, -1)} className="w-8 h-8 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
              </button>
              <span className="w-6 text-center font-bold text-white">{cart[product.id] || 0}</span>
              <button onClick={() => updateQuantity(product.id, 1)} className="w-8 h-8 rounded-lg bg-blue-500 text-white hover:bg-blue-600 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {totalValue > 0 && (
        <div className="fixed bottom-[72px] left-0 right-0 max-w-md mx-auto p-4 animate-in slide-in-from-bottom-10 z-20">
          <div className="bg-slate-800 border border-blue-500/30 rounded-2xl p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-400 font-medium">Total Order Value</span>
              <span className="text-2xl font-bold text-white">₹{totalValue}</span>
            </div>
            <button 
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/50 text-white font-bold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center"
            >
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : 'Place Order'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
