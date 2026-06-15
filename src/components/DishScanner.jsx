import React, { useState, useRef } from 'react';
import { UploadCloud, Camera, Loader2, AlertTriangle, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { analyzeDish } from '../services/gemini';

const DishScanner = () => {
  const [imagePreview, setImagePreview] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const dataURI = reader.result;
      setImagePreview(dataURI);
      
      setAnalyzing(true);
      const analysis = await analyzeDish(dataURI);
      setResult(analysis);
      setAnalyzing(false);
    };
    reader.readAsDataURL(file);
  };

  const getPercentage = (val, max) => {
    if (!val) return 0;
    const num = parseInt(val.replace(/\D/g, ''));
    return Math.min((num / max) * 100, 100);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass-panel p-8 md:p-12 rounded-[2rem] mx-auto max-w-4xl relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-skySystem/10 to-transparent pointer-events-none rounded-[2rem]" />
      
      <div className="text-center mb-8 relative z-10">
        <h3 className="text-3xl md:text-4xl font-extrabold mb-4 text-textMain flex items-center justify-center gap-3">
          <Activity className="text-skySystem" size={36} /> Dish Analyzer
        </h3>
        <p className="text-textMuted text-lg font-medium">Upload a photo of your meal to get a complete macro and allergen breakdown.</p>
      </div>
      
      {!imagePreview ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-300 hover:border-skySystem hover:bg-skySystem/5 transition-all duration-300 rounded-[2rem] p-16 flex flex-col items-center justify-center cursor-pointer bg-white/50 relative z-10 shadow-sm"
        >
          <UploadCloud size={56} className="text-skySystem mb-4" />
          <p className="font-bold text-textMain text-xl mb-2">Click or Drag Image</p>
          <p className="text-sm font-medium text-textMuted flex items-center gap-2">
            <Camera size={16} /> Supports live camera on mobile
          </p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            capture="environment" 
            className="hidden" 
          />
        </div>
      ) : (
        <div className="relative z-10 grid md:grid-cols-2 gap-8">
          <div className="relative rounded-[2rem] overflow-hidden shadow-md border border-slate-200 group h-80">
            <img src={imagePreview} alt="Dish Preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                onClick={() => { setImagePreview(null); setResult(null); }}
                className="bg-white/90 text-textMain px-6 py-3 rounded-xl font-bold transition-colors shadow-lg"
              >
                Scan Another Dish
              </button>
            </div>
            {analyzing && (
              <>
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                <motion.div 
                  initial={{ top: '0%' }}
                  animate={{ top: '100%' }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
                  className="absolute left-0 w-full h-1 bg-emerald-400 cyan-glow z-20"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-emerald-400 z-30 pointer-events-none">
                  <Activity size={48} className="mb-4 animate-pulse drop-shadow-[0_0_15px_rgba(52,211,153,0.8)]" />
                  <p className="font-bold text-xl tracking-widest uppercase drop-shadow-[0_0_10px_rgba(52,211,153,0.8)]">Scanning Protocol Active</p>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col justify-center">
            <AnimatePresence>
              {result && !analyzing && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  {result.allergens?.length > 0 && (
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-4 shadow-sm">
                      <AlertTriangle size={28} className="text-amber-500 shrink-0 mt-1" />
                      <div>
                        <h4 className="text-amber-700 font-bold text-lg mb-2">Allergen Alert</h4>
                        <div className="flex gap-2 flex-wrap">
                          {result.allergens.map(allergen => (
                            <span key={allergen} className="bg-amber-100 text-amber-800 px-3 py-1 rounded-lg text-sm font-bold shadow-sm border border-amber-200">
                              {allergen}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                    <h4 className="text-slate-800 font-bold text-lg mb-6 uppercase tracking-wider text-center">Nutrition Breakdown</h4>
                    
                    <div className="space-y-5">
                      <div>
                        <div className="flex justify-between text-sm font-bold mb-1">
                          <span className="text-slate-500 uppercase">Calories</span>
                          <span className="text-textMain">{result.calories}</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${getPercentage(result.calories, 1000)}%` }} transition={{ duration: 1 }} className="h-full bg-slate-800 rounded-full" />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-sm font-bold mb-1">
                          <span className="text-slate-500 uppercase">Protein</span>
                          <span className="text-textMain">{result.protein}</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${getPercentage(result.protein, 50)}%` }} transition={{ duration: 1 }} className="h-full bg-skySystem rounded-full" />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-sm font-bold mb-1">
                          <span className="text-slate-500 uppercase">Carbs</span>
                          <span className="text-textMain">{result.carbs}</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${getPercentage(result.carbs, 100)}%` }} transition={{ duration: 1 }} className="h-full bg-emerald-500 rounded-full" />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-sm font-bold mb-1">
                          <span className="text-slate-500 uppercase">Fats</span>
                          <span className="text-textMain">{result.fats}</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${getPercentage(result.fats, 40)}%` }} transition={{ duration: 1 }} className="h-full bg-amber-500 rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default DishScanner;
