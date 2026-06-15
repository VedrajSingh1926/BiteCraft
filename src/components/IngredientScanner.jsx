import React, { useRef, useState } from 'react';
import { Camera, Loader2 } from 'lucide-react';
import { identifyIngredientFromImage } from '../services/gemini';

const IngredientScanner = ({ onIngredientIdentified }) => {
  const fileInputRef = useRef(null);
  const [scanning, setScanning] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScanning(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataURI = reader.result;
      const ingredient = await identifyIngredientFromImage(dataURI);
      onIngredientIdentified(ingredient);
      setScanning(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex items-center gap-2">
      <button 
        type="button"
        onClick={() => fileInputRef.current?.click()}
        disabled={scanning}
        className="p-3.5 bg-accent/10 hover:bg-accent/20 text-accent rounded-xl transition-all flex items-center justify-center border border-accent/20 disabled:opacity-50 shadow-sm"
        title="Scan Ingredient"
      >
        {scanning ? <Loader2 size={24} className="animate-spin" /> : <Camera size={24} />}
      </button>
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        capture="environment" 
        className="hidden" 
      />
    </div>
  );
};

export default IngredientScanner;
