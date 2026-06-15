import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Flame, ChefHat, ArrowRight } from 'lucide-react';

const RecipeCard = ({ recipe, index, onView }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={onView}
      className="glass-panel rounded-[2rem] overflow-hidden cursor-pointer group hover:-translate-y-2 transition-all duration-300 relative border border-white"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />
      
      <div className="p-8 relative z-10">
        <h3 className="text-2xl font-black mb-4 text-textMain group-hover:text-accent transition-colors">
          {recipe.title}
        </h3>
        
        <div className="flex gap-4 mb-6">
          <span className="flex items-center gap-1.5 text-sm font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-lg">
            <Clock size={16} className="text-accent" /> {recipe.prepTime}
          </span>
          <span className="flex items-center gap-1.5 text-sm font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-lg">
            <ChefHat size={16} className="text-accent" /> {recipe.difficulty}
          </span>
        </div>

        <div className="space-y-3 mb-8">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Key Ingredients</p>
          <div className="flex flex-wrap gap-2">
            {recipe.ingredients.slice(0, 3).map((ing, i) => (
              <span key={i} className="text-xs font-semibold bg-white border border-slate-200 text-slate-600 px-2 py-1 rounded-md shadow-sm">
                {ing}
              </span>
            ))}
            {recipe.ingredients.length > 3 && (
              <span className="text-xs font-semibold bg-slate-50 border border-slate-200 text-slate-400 px-2 py-1 rounded-md">
                +{recipe.ingredients.length - 3} more
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-6 mt-6">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-400 uppercase">Estimated</span>
            <span className="font-black text-lg text-slate-700 flex items-center gap-1">
              <Flame size={18} className="text-orange-500" /> {recipe.calories || recipe.macros?.calories || 'N/A'}
            </span>
          </div>
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/30 group-hover:bg-accentHover transition-colors"
          >
            <ArrowRight size={20} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default RecipeCard;
