import React from 'react';
import { ChefHat } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 glass-panel border-b border-white/40 px-6 py-4 flex justify-between items-center"
    >
      <div className="flex items-center gap-3">
        <ChefHat className="text-accent" size={32} />
        <h1 className="text-2xl font-black tracking-tight text-textMain">
          Bite<span className="text-accent">Craft</span> <span className="text-skySystem font-bold text-lg">AI</span>
        </h1>
      </div>
    </motion.nav>
  );
};

export default Navbar;
