import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ChefHat, Flame, ListOrdered, Activity, ShoppingCart, Clock, TrendingUp } from 'lucide-react';

const MacroWheel = ({ macros }) => {
  const p = parseInt(macros?.protein?.replace(/\D/g, '')) || 0;
  const c = parseInt(macros?.carbs?.replace(/\D/g, '')) || 0;
  const f = parseInt(macros?.fats?.replace(/\D/g, '')) || 0;
  const total = p + c + f || 1; 

  const pPct = (p / total) * 100;
  const cPct = (c / total) * 100;
  const fPct = (f / total) * 100;

  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  
  const pDash = (pPct / 100) * circumference;
  const cDash = (cPct / 100) * circumference;
  const fDash = (fPct / 100) * circumference;

  const pOffset = 0;
  const cOffset = -pDash;
  const fOffset = -pDash - cDash;

  return (
    <div className="relative w-48 h-48 mx-auto cyan-glow rounded-full flex items-center justify-center bg-slate-900 shadow-2xl mb-8 mt-4">
      <svg className="w-full h-full -rotate-90 absolute inset-0" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r={radius} fill="transparent" stroke="#1e293b" strokeWidth="16" />
        <motion.circle initial={{ strokeDasharray: `0 ${circumference}` }} animate={{ strokeDasharray: `${pDash} ${circumference}` }} transition={{ duration: 1.5, ease: "easeOut" }} cx="80" cy="80" r={radius} fill="transparent" stroke="#38bdf8" strokeWidth="16" strokeDashoffset={pOffset} strokeLinecap="round" />
        <motion.circle initial={{ strokeDasharray: `0 ${circumference}` }} animate={{ strokeDasharray: `${cDash} ${circumference}` }} transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }} cx="80" cy="80" r={radius} fill="transparent" stroke="#34d399" strokeWidth="16" strokeDashoffset={cOffset} strokeLinecap="round" />
        <motion.circle initial={{ strokeDasharray: `0 ${circumference}` }} animate={{ strokeDasharray: `${fDash} ${circumference}` }} transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }} cx="80" cy="80" r={radius} fill="transparent" stroke="#f59e0b" strokeWidth="16" strokeDashoffset={fOffset} strokeLinecap="round" />
      </svg>
      <div className="text-center z-10 text-white flex flex-col items-center justify-center mt-2">
        <Flame className="text-orange-500 mb-1" size={28} />
        <span className="text-3xl font-black leading-none">{macros?.calories || 'N/A'}</span>
      </div>
    </div>
  );
};

const RecipeModal = ({ recipe, onClose }) => {
  const [hoveredStep, setHoveredStep] = useState(null);

  return (
    <AnimatePresence>
      {recipe && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 transition-opacity"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 pointer-events-none">
            <motion.div
              layoutId={`recipe-${recipe.title}`}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-slate-50 w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-[2rem] pointer-events-auto relative shadow-2xl border border-white"
            >
              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full bg-white hover:bg-slate-200 transition-colors text-textMain cursor-pointer z-20 shadow-sm"
              >
                <X size={24} />
              </button>

              <div className="p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />
                
                <div className="grid md:grid-cols-12 gap-12">
                  
                  {/* Left Deck: Overview & Macros */}
                  <div className="md:col-span-5 bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
                    <div className="absolute -top-20 -left-20 w-64 h-64 bg-skySystem/10 rounded-full blur-3xl" />
                    
                    <h2 className="text-3xl md:text-4xl font-black mb-6 text-slate-800 leading-tight relative z-10">
                      {recipe.title}
                    </h2>

                    <div className="flex gap-3 mb-8 overflow-x-auto pb-2 relative z-10">
                      <span className="bg-slate-100 px-4 py-2 rounded-xl font-bold text-slate-700 flex items-center gap-2 whitespace-nowrap text-sm">
                        <Clock size={16} className="text-accent" /> {recipe.prepTime}
                      </span>
                      <span className="bg-slate-100 px-4 py-2 rounded-xl font-bold text-slate-700 flex items-center gap-2 whitespace-nowrap text-sm">
                        <TrendingUp size={16} className="text-accent" /> {recipe.difficulty}
                      </span>
                    </div>

                    {recipe.macros && (
                      <div className="mb-10 relative z-10">
                        <h4 className="text-lg font-bold mb-4 flex items-center justify-center gap-2 text-slate-800 uppercase tracking-widest">
                          <Activity className="text-skySystem" size={20} /> Macro-Wheel
                        </h4>
                        
                        <MacroWheel macros={recipe.macros} />
                        
                        <div className="flex justify-center gap-6 mt-6">
                          <div className="flex flex-col items-center"><div className="w-3 h-3 rounded-full bg-[#38bdf8] mb-1" /><span className="text-xs font-bold text-slate-500 uppercase">Pro</span><span className="font-black">{recipe.macros.protein}</span></div>
                          <div className="flex flex-col items-center"><div className="w-3 h-3 rounded-full bg-[#34d399] mb-1" /><span className="text-xs font-bold text-slate-500 uppercase">Carb</span><span className="font-black">{recipe.macros.carbs}</span></div>
                          <div className="flex flex-col items-center"><div className="w-3 h-3 rounded-full bg-[#f59e0b] mb-1" /><span className="text-xs font-bold text-slate-500 uppercase">Fat</span><span className="font-black">{recipe.macros.fats}</span></div>
                        </div>
                      </div>
                    )}

                    <div className="relative z-10">
                      <h4 className="text-xl font-bold mb-4 flex items-center gap-3 text-slate-800">
                        <ChefHat className="text-accent" size={24} /> Ingredients Matrix
                      </h4>
                      <ul className="space-y-3">
                        {recipe.ingredients.map((ing, i) => (
                          <motion.li 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 + 0.2 }}
                            key={i} 
                            className="flex items-start gap-3 text-textMain bg-slate-50 p-3 rounded-xl border border-slate-100"
                          >
                            <CheckCircle2 className="text-accent shrink-0 mt-0.5" size={18} />
                            <span className="font-semibold text-slate-700 text-sm">{ing}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Deck: Instructions & Shopping Ticket */}
                  <div className="md:col-span-7">
                    
                    {recipe.missingIngredients?.length > 0 && (
                      <motion.div 
                        initial={{ opacity: 0, y: -20, rotate: -2 }}
                        animate={{ opacity: 1, y: 0, rotate: 0 }}
                        className="mb-10 jagged-ticket p-6 bg-amber-50"
                      >
                        <h4 className="text-amber-800 font-bold text-xl mb-4 flex items-center gap-2">
                          <ShoppingCart size={24} /> Missing Provisions
                        </h4>
                        <ul className="flex flex-wrap gap-2">
                          {recipe.missingIngredients.map((item, i) => (
                            <li key={i} className="bg-amber-200/50 text-amber-900 px-3 py-1.5 rounded-md text-sm font-bold shadow-sm">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}

                    <div>
                      <h4 className="text-3xl font-black mb-8 flex items-center gap-3 text-slate-800">
                        <ListOrdered className="text-accent" size={32} /> Execution Protocol
                      </h4>
                      <ol className="space-y-4">
                        {recipe.steps.map((step, i) => {
                          const isHovered = hoveredStep === i;
                          const isOtherHovered = hoveredStep !== null && hoveredStep !== i;
                          
                          return (
                            <motion.li 
                              onMouseEnter={() => setHoveredStep(i)}
                              onMouseLeave={() => setHoveredStep(null)}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 + 0.3 }}
                              key={i} 
                              className={`flex gap-5 items-start p-5 rounded-2xl transition-all duration-300 cursor-pointer border ${isHovered ? 'bg-white shadow-xl scale-105 border-accent/20 z-10 relative' : 'bg-white/50 shadow-sm border-white'} ${isOtherHovered ? 'opacity-40 blur-[2px]' : 'opacity-100'}`}
                            >
                              <span className={`flex items-center justify-center font-black w-12 h-12 rounded-2xl shrink-0 shadow-inner text-xl transition-colors ${isHovered ? 'bg-accent text-white' : 'bg-slate-100 text-slate-400'}`}>
                                {i + 1}
                              </span>
                              <p className={`font-medium leading-relaxed pt-2 text-lg transition-colors ${isHovered ? 'text-slate-800' : 'text-slate-600'}`}>{step}</p>
                            </motion.li>
                          );
                        })}
                      </ol>
                    </div>

                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default RecipeModal;
