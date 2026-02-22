/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Calculator, Info, ShoppingCart, Tag, ArrowRight, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [marketPrice, setMarketPrice] = useState<string>('');
  const [bestPrice, setBestPrice] = useState<number | null>(null);

  useEffect(() => {
    const price = parseFloat(marketPrice);
    if (!isNaN(price) && price > 0) {
      // Formula: 2x Market Price - 0.01
      const calculated = (price * 2) - 0.01;
      setBestPrice(calculated);
    } else {
      setBestPrice(null);
    }
  }, [marketPrice]);

  const handleClear = () => {
    setMarketPrice('');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-600 p-2 rounded-lg">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-bold text-lg tracking-tight">Supermarket Together</h1>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-slate-100 px-2 py-1 rounded">
            Price Tool
          </span>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-8 space-y-6">
        {/* Hero Section */}
        <section className="space-y-2">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Best Price Calculator
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Quickly determine the maximum recommended selling price for your inventory.
          </p>
        </section>

        {/* Calculator Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 space-y-6">
            <div className="space-y-4">
              <label htmlFor="market-price" className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                Market Price ($)
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <Tag className="w-5 h-5" />
                </div>
                <input
                  id="market-price"
                  type="number"
                  step="0.01"
                  inputMode="decimal"
                  placeholder="0.00"
                  value={marketPrice}
                  onChange={(e) => setMarketPrice(e.target.value)}
                  className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-12 text-xl font-medium focus:ring-2 focus:ring-emerald-500 transition-all outline-none placeholder:text-slate-300"
                />
                {marketPrice && (
                  <button
                    onClick={handleClear}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    <RefreshCcw className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {bestPrice !== null ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100 flex flex-col items-center justify-center text-center space-y-2"
                >
                  <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">
                    Recommended Max Price
                  </span>
                  <div className="text-4xl font-black text-emerald-700 tabular-nums">
                    ${bestPrice.toFixed(2)}
                  </div>
                  <div className="flex items-center gap-1 text-emerald-600/70 text-[10px] font-medium">
                    <span>{marketPrice}</span>
                    <ArrowRight className="w-3 h-3" />
                    <span>x2 - $0.01</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-slate-50 rounded-2xl p-8 border border-slate-100 flex flex-col items-center justify-center text-center space-y-3"
                >
                  <Calculator className="w-8 h-8 text-slate-300" />
                  <p className="text-slate-400 text-sm font-medium">
                    Enter a market price above to see the calculation
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Info Box */}
        <section className="bg-indigo-50 rounded-2xl p-5 border border-indigo-100 flex gap-4">
          <div className="bg-indigo-100 p-2 rounded-xl h-fit">
            <Info className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="space-y-1">
            <h3 className="text-indigo-900 font-bold text-sm">Developer Recommendation</h3>
            <p className="text-indigo-700/80 text-xs leading-relaxed">
              The game developers recommend setting your prices to <span className="font-bold">double the market price minus $0.01</span>. This is widely considered the "sweet spot" for maximizing profit without driving customers away.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 pb-12 text-center space-y-4">
          <div className="h-px bg-slate-200 w-12 mx-auto" />
          <p className="text-slate-400 text-[11px] font-medium tracking-wide uppercase">
            Made by nemanja milin
          </p>
        </footer>
      </main>
    </div>
  );
}
