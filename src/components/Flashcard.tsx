import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw } from 'lucide-react';

interface FlashcardProps {
  front: string;
  back: string;
}

const Flashcard: React.FC<FlashcardProps> = ({ front, back }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="perspective-1000 w-full max-w-md aspect-[3/2] cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative w-full h-full transition-all duration-500 preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden bg-white border-2 border-emerald-100 rounded-3xl shadow-lg flex flex-col items-center justify-center p-8 text-center">
          <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-4">Khái niệm</span>
          <h3 className="text-2xl font-bold text-slate-800 leading-tight">{front}</h3>
          <div className="mt-8 flex items-center text-slate-400 text-sm">
            <RotateCcw className="h-4 w-4 mr-2" /> Click để xem đáp án
          </div>
        </div>

        {/* Back */}
        <div 
          className="absolute inset-0 backface-hidden bg-emerald-600 rounded-3xl shadow-lg flex flex-col items-center justify-center p-8 text-center"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <span className="text-xs font-bold text-emerald-200 uppercase tracking-widest mb-4">Giải thích</span>
          <p className="text-xl text-white font-medium leading-relaxed">{back}</p>
          <div className="mt-8 flex items-center text-emerald-200 text-sm">
            <RotateCcw className="h-4 w-4 mr-2" /> Click để quay lại
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Flashcard;
