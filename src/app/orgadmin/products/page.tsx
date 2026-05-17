'use client';

import { useState } from 'react';

const INITIAL_PRODUCTS = [
  { id: 1, sku: 'REL-TEA-001', name: 'Premium Gold Tea 250g', mrp: 180, dp: 155, stock: 450 },
  { id: 2, sku: 'REL-COF-001', name: 'Arabica Coffee 200g', mrp: 320, dp: 275, stock: 220 },
  { id: 3, sku: 'REL-BIS-001', name: 'Butter Biscuits Pack', mrp: 45, dp: 38, stock: 1200 },
  { id: 4, sku: 'REL-OIL-001', name: 'Sunflower Oil 1L', mrp: 160, dp: 140, stock: 680 },
  { id: 5, sku: 'REL-RIC-001', name: 'Basmati Rice 5kg', mrp: 450, dp: 395, stock: 340 },
];

export default function ProductsPage() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', sku: '', mrp: '', dp: '', stock: '' });

  const handleAdd = () => {
    if (!form.name || !form.sku) return;
    setProducts(prev => [...prev, { id: prev.length + 1, sku: form.sku, name: form.name, mrp: Number(form.mrp), dp: Number(form.dp), stock: Number(form.stock) }]);
    setForm({ name: '', sku: '', mrp: '', dp: '', stock: '' });
    setShowAdd(false);
  };

  const handleDelete = (id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Product Catalog</h1>
          <p className="text-slate-400 mt-1">Manage SKUs that your salespeople sell at retail stores</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 px-5 rounded-xl transition-all flex items-center space-x-2 shadow-[0_4px_14px_0_rgba(59,130,246,0.39)]">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          <span>Add Product</span>
        </button>
      </header>

      <section className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-800/50 text-xs text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="p-4 font-semibold">SKU</th>
              <th className="p-4 font-semibold">Product Name</th>
              <th className="p-4 font-semibold text-right">MRP</th>
              <th className="p-4 font-semibold text-right">Distributor Price</th>
              <th className="p-4 font-semibold text-right">Stock</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="p-4 font-mono text-xs text-blue-400">{p.sku}</td>
                <td className="p-4 font-medium text-white">{p.name}</td>
                <td className="p-4 text-right text-white">₹{p.mrp}</td>
                <td className="p-4 text-right text-emerald-400 font-medium">₹{p.dp}</td>
                <td className="p-4 text-right">
                  <span className={`font-bold ${p.stock < 100 ? 'text-red-400' : 'text-white'}`}>{p.stock}</span>
                </td>
                <td className="p-4 text-right">
                  <button onClick={() => handleDelete(p.id)} className="text-xs text-red-400 hover:text-red-300 font-medium">Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {showAdd && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-slate-900 w-full max-w-md rounded-3xl border border-slate-700 shadow-2xl">
            <div className="p-6 border-b border-slate-800"><h2 className="text-xl font-bold text-white">Add New Product</h2></div>
            <div className="p-6 space-y-4">
              <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Product Name" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500" />
              <input value={form.sku} onChange={e => setForm(p => ({ ...p, sku: e.target.value }))} placeholder="SKU Code" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500" />
              <div className="grid grid-cols-3 gap-3">
                <input value={form.mrp} onChange={e => setForm(p => ({ ...p, mrp: e.target.value }))} placeholder="MRP" type="number" className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500" />
                <input value={form.dp} onChange={e => setForm(p => ({ ...p, dp: e.target.value }))} placeholder="DP" type="number" className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500" />
                <input value={form.stock} onChange={e => setForm(p => ({ ...p, stock: e.target.value }))} placeholder="Stock" type="number" className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500" />
              </div>
            </div>
            <div className="p-6 border-t border-slate-800 flex justify-end space-x-3">
              <button onClick={() => setShowAdd(false)} className="px-5 py-2 text-slate-400 font-medium">Cancel</button>
              <button onClick={handleAdd} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-xl transition-all">Add Product</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
