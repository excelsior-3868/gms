'use client';

import React, { useEffect, useState } from 'react';
import MainLayout from '@/components/main-layout';
import { productService } from '@/services/product.service';
import { 
  Package, Search, Plus, AlertTriangle, 
  BarChart3, MoreHorizontal, ShoppingBag, 
  Tag, Layers, ArrowRight 
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function InventoryPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'all' | 'low'>('all');

  useEffect(() => {
    fetchProducts();
  }, [view]);

  async function fetchProducts() {
    try {
      setLoading(true);
      const data = await productService.getAll(undefined, view === 'low');
      setProducts(data);
    } catch (err) {
      console.error('Failed to fetch products', err);
    } finally {
      setLoading(false);
    }
  }

  if (loading && products.length === 0) return (
    <MainLayout>
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-8 h-8 border-4 border-[#39FF14] border-t-transparent rounded-full animate-spin"></div>
        </div>
    </MainLayout>
  );

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
                <h1 className="text-2xl font-bold">Inventory & Equipment</h1>
                <p className="text-slate-400 text-sm">Manage supplements, gym gear, and assets.</p>
            </div>
            <div className="flex items-center gap-3">
                <div className="bg-[#1E293B] border border-white/5 rounded-xl p-1 flex">
                    <button 
                        onClick={() => setView('all')}
                        className={cn(
                            "px-4 py-2 rounded-lg text-xs font-bold transition-all",
                            view === 'all' ? "bg-white/10 text-white" : "text-slate-500 hover:text-white"
                        )}
                    >
                        All Stock
                    </button>
                    <button 
                        onClick={() => setView('low')}
                        className={cn(
                            "px-4 py-2 rounded-lg text-xs font-bold transition-all",
                            view === 'low' ? "bg-red-500/10 text-red-400" : "text-slate-500 hover:text-white"
                        )}
                    >
                        Low Stock Alert
                    </button>
                </div>
                <button className="flex items-center gap-2 bg-[#39FF14] text-black font-bold px-5 py-2.5 rounded-xl text-sm transition-all hover:shadow-[0_0_20px_rgba(57,255,20,0.3)]">
                    <Plus className="w-4 h-4" /> Add Item
                </button>
            </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {['All', 'Supplements', 'Apparel', 'Equipment', 'Drinks', 'Accessories'].map((cat) => (
                <button key={cat} className="whitespace-nowrap bg-[#1E293B] border border-white/5 px-4 py-2 rounded-full text-xs font-medium text-slate-400 hover:border-[#39FF14]/30 hover:text-white transition-all">
                    {cat}
                </button>
            ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.length > 0 ? products.map((product) => (
                <div key={product.id} className="bg-[#1E293B] rounded-2xl border border-white/5 overflow-hidden group hover:border-[#39FF14]/30 transition-all">
                    <div className="h-48 bg-slate-800 relative flex items-center justify-center border-b border-white/5 overflow-hidden">
                        <ShoppingBag className="w-12 h-12 text-slate-700 group-hover:scale-110 transition-transform duration-500" />
                        {product.stock <= 5 && (
                            <div className="absolute top-4 left-4 flex items-center gap-1 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg animate-pulse">
                                <AlertTriangle className="w-3 h-3" /> LOW STOCK
                            </div>
                        )}
                        <div className="absolute top-4 right-4 p-2 bg-black/40 backdrop-blur-md rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreHorizontal className="w-4 h-4 text-white" />
                        </div>
                    </div>
                    <div className="p-5">
                        <div className="flex items-center justify-between mb-2">
                             <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{product.category || 'Supplement'}</span>
                             <span className="text-sm font-bold text-[#39FF14]">Rs. {product.price}</span>
                        </div>
                        <h3 className="font-bold text-lg mb-4 group-hover:text-[#39FF14] transition-colors line-clamp-1">{product.name}</h3>
                        
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-500 font-bold uppercase">Stock</span>
                                <span className={cn(
                                    "text-lg font-black",
                                    product.stock <= 5 ? "text-red-400" : "text-white"
                                )}>{product.stock}</span>
                            </div>
                            <div className="h-8 w-px bg-white/5"></div>
                            <div className="flex flex-col text-right">
                                <span className="text-[10px] text-slate-500 font-bold uppercase">Sold</span>
                                <span className="text-lg font-black text-slate-300">12</span>
                            </div>
                        </div>

                        <button className="w-full bg-white/5 border border-white/10 py-2.5 rounded-xl text-xs font-bold hover:bg-[#39FF14] hover:text-black transition-all flex items-center justify-center gap-2 group/btn">
                            Update Details <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            )) : (
                <div className="col-span-full py-24 text-center bg-[#1E293B] rounded-2xl border border-dashed border-white/10">
                     <Package className="w-12 h-12 mx-auto mb-4 opacity-10" />
                     <p className="text-slate-500 text-sm font-medium">No inventory items found.</p>
                     <button className="text-[#39FF14] text-xs font-bold mt-4 hover:underline">Add your first product</button>
                </div>
            )}
        </div>
      </div>
    </MainLayout>
  );
}
