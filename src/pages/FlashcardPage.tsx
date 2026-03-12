import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { flashcardData } from '../data/flashcardData';
import Flashcard from '../components/Flashcard';
import { ChevronLeft, ChevronRight, RefreshCw, Info } from 'lucide-react';

const FlashcardPage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % flashcardData.length);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + flashcardData.length) % flashcardData.length);
  };

  const reset = () => {
    setCurrentIndex(0);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-slate-900 mb-4">Flashcards Học Nhanh</h1>
          <p className="text-slate-600">
            Lật thẻ để xem định nghĩa và giải thích các khái niệm môi trường quan trọng.
          </p>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-full flex items-center justify-center gap-4 sm:gap-8 mb-12">
            <button
              onClick={prevCard}
              className="p-4 rounded-full bg-white shadow-sm border border-slate-100 text-slate-600 hover:text-emerald-600 hover:border-emerald-200 transition-all"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-md"
              >
                <Flashcard
                  front={flashcardData[currentIndex].front}
                  back={flashcardData[currentIndex].back}
                />
              </motion.div>
            </AnimatePresence>

            <button
              onClick={nextCard}
              className="p-4 rounded-full bg-white shadow-sm border border-slate-100 text-slate-600 hover:text-emerald-600 hover:border-emerald-200 transition-all"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <div className="flex items-center space-x-6">
            <div className="text-slate-500 font-bold">
              Thẻ {currentIndex + 1} / {flashcardData.length}
            </div>
            <button
              onClick={reset}
              className="flex items-center px-4 py-2 bg-slate-200 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-300 transition-all"
            >
              <RefreshCw className="h-4 w-4 mr-2" /> Bắt đầu lại
            </button>
          </div>

          <div className="mt-16 max-w-xl w-full bg-blue-50 border border-blue-100 rounded-2xl p-6 flex items-start">
            <Info className="h-6 w-6 text-blue-500 mr-4 flex-shrink-0" />
            <p className="text-blue-700 text-sm leading-relaxed">
              <strong>Mẹo học tập:</strong> Hãy cố gắng tự trả lời trước khi lật thẻ. Việc chủ động gợi nhớ kiến thức giúp não bộ ghi nhớ thông tin lâu hơn gấp nhiều lần so với chỉ đọc.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlashcardPage;
