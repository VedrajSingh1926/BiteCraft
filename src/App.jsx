import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Navbar from './components/Navbar';
import RecipeCard from './components/RecipeCard';
import RecipeModal from './components/RecipeModal';
import Loader from './components/Loader';
import DishScanner from './components/DishScanner';
import IngredientScanner from './components/IngredientScanner';
import { fetchRecipes } from './services/gemini';
import { Sparkles, X, Clock, Flame, Utensils, Activity, ChefHat } from 'lucide-react';

const MOODS = ['Comfort', 'Healthy', 'Lazy', 'Chef Mode', 'Elegant'];
const TIMES = ['<15 mins', '<30 mins', '<60 mins'];

const App = () => {
  const [activeTab, setActiveTab] = useState('synthesizer'); // synthesizer | analyzer
  const [focusedInput, setFocusedInput] = useState(null);
  
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -450]);

  const getIngredientColor = (name) => {
    const n = name.toLowerCase();
    if (n.includes('tomato') || n.includes('pepper') || n.includes('chili')) return 'bg-red-100/80 text-red-800 border-red-200';
    if (n.includes('mint') || n.includes('basil') || n.includes('spinach')) return 'bg-emerald-100/80 text-emerald-800 border-emerald-200';
    if (n.includes('chicken') || n.includes('meat') || n.includes('beef')) return 'bg-orange-100/80 text-orange-800 border-orange-200';
    if (n.includes('cheese') || n.includes('butter') || n.includes('milk') || n.includes('egg')) return 'bg-yellow-100/80 text-yellow-800 border-yellow-200';
    return 'bg-white/90 text-textMain border-slate-200';
  };

  const [ingredients, setIngredients] = useState([]);
  const [ingName, setIngName] = useState('');
  const [ingQty, setIngQty] = useState('');
  const [ingReq, setIngReq] = useState('');
  
  const [mood, setMood] = useState('Comfort');
  const [time, setTime] = useState('<30 mins');
  
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const handleAddIngredient = (e) => {
    if ((e.type === 'keydown' && e.key === 'Enter') || e.type === 'click') {
      e.preventDefault();
      if (!ingName.trim()) return;
      
      const newIng = {
        id: Date.now().toString(),
        name: ingName.trim(),
        qty: ingQty.trim() || '1 unit',
        req: ingReq.trim() || ''
      };
      
      setIngredients([...ingredients, newIng]);
      setIngName('');
      setIngQty('');
      setIngReq('');
    }
  };

  const removeIngredient = (idToRemove) => {
    setIngredients(ingredients.filter(ing => ing.id !== idToRemove));
  };

  const handleIngredientIdentified = (ingredient) => {
    setIngredients(prev => [...prev, ingredient]);
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (ingredients.length === 0) {
      alert("Please add some ingredients first!");
      return;
    }

    setLoading(true);
    setRecipes([]);
    try {
      const results = await fetchRecipes(ingredients, mood, time);
      setRecipes(results || []);
    } catch (err) {
      console.error(err);
      alert("Failed to generate recipes.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-textMain font-sans antialiased">
      {/* Layer 1: Deep Base Fluid Canvas */}
      <div className="fixed inset-0 fluid-bg -z-30" />
      
      {/* Layer 2: Floating Parallax Chaos */}
      <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden">
        <motion.div style={{ y: y1 }} className="absolute top-[20%] left-[10%] opacity-20 text-white"><Utensils size={120} strokeWidth={1} /></motion.div>
        <motion.div style={{ y: y3 }} className="absolute top-[60%] left-[80%] opacity-20 text-white"><ChefHat size={160} strokeWidth={1} /></motion.div>
        <motion.div style={{ y: y2 }} className="absolute top-[40%] left-[60%] opacity-20 text-white"><Flame size={100} strokeWidth={1} /></motion.div>
        <motion.div style={{ y: y1 }} className="absolute top-[80%] left-[20%] opacity-20 text-white"><Clock size={140} strokeWidth={1} /></motion.div>
        <motion.div style={{ y: y3 }} className="absolute top-[10%] left-[40%] opacity-20 text-white"><Sparkles size={80} strokeWidth={1} /></motion.div>
      </div>

      <Navbar />

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-10 relative z-10">
        
        {/* Tab Navigation */}
        <div className="flex justify-center mb-10">
          <div className="glass-panel p-1.5 rounded-[1.25rem] flex gap-2">
            <button
              onClick={() => setActiveTab('synthesizer')}
              className={`px-6 py-3 rounded-[1rem] font-bold flex items-center gap-2 transition-all ${activeTab === 'synthesizer' ? 'bg-accent text-white shadow-md' : 'text-textMuted hover:text-textMain hover:bg-slate-100'}`}
            >
              <Utensils size={20} /> Recipe Synthesizer
            </button>
            <button
              onClick={() => setActiveTab('analyzer')}
              className={`px-6 py-3 rounded-[1rem] font-bold flex items-center gap-2 transition-all ${activeTab === 'analyzer' ? 'bg-skySystem text-white shadow-md' : 'text-textMuted hover:text-textMain hover:bg-slate-100'}`}
            >
              <Activity size={20} /> Dish Analyzer
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'analyzer' ? (
            <motion.div key="analyzer" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <DishScanner />
            </motion.div>
          ) : (
            <motion.div key="synthesizer" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <section className="text-center mb-16 mt-6">
                <motion.h2 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-5xl md:text-7xl font-black tracking-tighter mb-6 text-textMain"
                >
                  Craft Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-emerald-400">Perfect</span> Meal
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-textMuted max-w-2xl mx-auto text-xl mb-12 font-medium"
                >
                  Enter your ingredients, set the vibe, and let AI synthesize the ultimate recipe.
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="glass-panel p-6 md:p-10 rounded-[2rem] mx-auto max-w-4xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none rounded-[2rem]" />
                  
                  <div className="mb-10 text-left relative z-10">
                    <label className="block text-sm font-bold mb-4 ml-2 text-textMuted uppercase tracking-widest">Ingredients Matrix</label>
                    
                    {/* Chips Display */}
                    <div className="flex flex-wrap gap-3 mb-6 min-h-[40px]">
                      <AnimatePresence>
                        {ingredients.map(ing => (
                          <motion.span 
                            key={ing.id} 
                            layout
                            initial={{ scale: 0, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0, opacity: 0, y: -20 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className={`px-4 py-2 rounded-2xl text-sm font-bold flex items-center gap-3 border shadow-sm group transition-colors ${getIngredientColor(ing.name)} backdrop-blur-md`} 
                          >
                            <div className="flex flex-col">
                              <span>{ing.name} <span className="opacity-70">({ing.qty})</span></span>
                              {ing.req && <span className="text-xs opacity-60">{ing.req}</span>}
                            </div>
                            <button 
                              onClick={() => removeIngredient(ing.id)}
                              className="p-1.5 rounded-full hover:bg-black/10 transition-colors"
                            >
                              <X size={16} />
                            </button>
                          </motion.span>
                        ))}
                      </AnimatePresence>
                    </div>

                    {/* Neomorphic Pill Inline Form */}
                    <motion.div layout className="bg-white/80 backdrop-blur-xl rounded-full border border-white/60 p-2 flex flex-col md:flex-row gap-2 shadow-xl shadow-slate-200/50 items-stretch mx-auto relative z-20">
                      <div className="flex items-center pl-2">
                        <IngredientScanner onIngredientIdentified={handleIngredientIdentified} />
                      </div>
                      
                      <div className="h-8 w-px bg-slate-200 hidden md:block mx-1 my-auto" />
                      
                      <motion.div 
                        layout
                        className={`flex flex-col md:flex-row flex-1 transition-all duration-300 ease-out`}
                      >
                        <motion.input
                          layout
                          type="text"
                          value={ingName}
                          onChange={(e) => setIngName(e.target.value)}
                          onFocus={() => setFocusedInput('name')}
                          onBlur={() => setFocusedInput(null)}
                          placeholder="Name (e.g. Tomato)"
                          className={`bg-transparent outline-none text-slate-800 font-semibold placeholder:text-slate-400 py-3 px-4 text-base transition-all duration-300 ${focusedInput === 'name' ? 'flex-[3] bg-slate-50/50 rounded-full' : 'flex-[1.5]'}`}
                        />
                        <motion.input
                          layout
                          type="text"
                          value={ingQty}
                          onChange={(e) => setIngQty(e.target.value)}
                          onFocus={() => setFocusedInput('qty')}
                          onBlur={() => setFocusedInput(null)}
                          placeholder="Qty (e.g. 2 pcs)"
                          className={`bg-transparent outline-none text-slate-800 font-semibold placeholder:text-slate-400 py-3 px-4 text-base md:border-l border-slate-200 transition-all duration-300 ${focusedInput === 'qty' ? 'flex-[2] bg-slate-50/50 rounded-full' : 'flex-1'}`}
                        />
                        <motion.input
                          layout
                          type="text"
                          value={ingReq}
                          onChange={(e) => setIngReq(e.target.value)}
                          onKeyDown={handleAddIngredient}
                          onFocus={() => setFocusedInput('req')}
                          onBlur={() => setFocusedInput(null)}
                          placeholder="Req (e.g. chopped)"
                          className={`bg-transparent outline-none text-slate-800 font-semibold placeholder:text-slate-400 py-3 px-4 text-base md:border-l border-slate-200 transition-all duration-300 ${focusedInput === 'req' ? 'flex-[2] bg-slate-50/50 rounded-full' : 'flex-1'}`}
                        />
                      </motion.div>
                      
                      <motion.button
                        layout
                        type="button"
                        onClick={handleAddIngredient}
                        disabled={!ingName.trim()}
                        className="shifting-gradient text-white font-bold px-8 py-3 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed ml-auto shadow-md"
                      >
                        Add
                      </motion.button>
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12 text-left relative z-10">
                    <div>
                      <label className="block text-sm font-bold mb-4 ml-2 text-textMuted uppercase tracking-widest">Vibe / Mood</label>
                      <div className="flex gap-3 flex-wrap">
                        {MOODS.map(m => (
                          <button
                            key={m}
                            onClick={() => setMood(m)}
                            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${mood === m ? 'bg-accent text-white shadow-lg shadow-accent/40 scale-105' : 'bg-white hover:bg-slate-50 border border-slate-200 text-textMain'}`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-bold mb-4 ml-2 text-textMuted uppercase tracking-widest">Time Constraint</label>
                      <div className="flex gap-3 flex-wrap">
                        {TIMES.map(t => (
                          <button
                            key={t}
                            onClick={() => setTime(t)}
                            className={`px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all duration-300 ${time === t ? 'bg-accent text-white shadow-lg shadow-accent/40 scale-105' : 'bg-white hover:bg-slate-50 border border-slate-200 text-textMain'}`}
                          >
                            <Clock size={16} /> {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleGenerate}
                    disabled={loading || ingredients.length === 0}
                    className="w-full bg-accent text-white font-black text-xl rounded-2xl shadow-xl shadow-accent/30 hover:shadow-accent/50 transition-all flex items-center justify-center gap-3 py-5 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden relative group z-10"
                  >
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    <span className="relative flex items-center gap-3">
                      <Sparkles size={28} className="group-hover:rotate-12 transition-transform" /> 
                      Synthesize Recipes
                    </span>
                  </motion.button>
                </motion.div>
              </section>

              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Loader />
                  </motion.div>
                ) : (
                  recipes.length > 0 && (
                    <motion.section 
                      key="results"
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="pb-20 pt-10"
                    >
                      <div className="flex items-center justify-center mb-16">
                        <h3 className="text-4xl font-extrabold tracking-tight flex items-center gap-4 text-textMain">
                          <Flame className="text-accent" size={36} /> Synthesized Results
                        </h3>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {recipes.map((recipe, index) => (
                          <RecipeCard 
                            key={index} 
                            index={index}
                            recipe={recipe} 
                            onView={() => setSelectedRecipe(recipe)} 
                          />
                        ))}
                      </div>
                    </motion.section>
                  )
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <RecipeModal 
        recipe={selectedRecipe} 
        onClose={() => setSelectedRecipe(null)} 
      />
    </div>
  );
};

export default App;
