import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { theoryData } from '../data/theoryData';
import TheoryCard from '../components/TheoryCard';
import { X, CheckCircle } from 'lucide-react';

const Theory = () => {
  const [selectedTopic, setSelectedTopic] = useState<typeof theoryData[0] | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 mb-4">Lý thuyết Môi trường</h1>
          <p className="text-slate-600 max-w-2xl">
            Tổng hợp các kiến thức trọng tâm về bảo vệ môi trường, xử lý chất thải và biến đổi khí hậu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {theoryData.map((topic) => (
            <TheoryCard
              key={topic.id}
              title={topic.title}
              description={topic.description}
              image={topic.image}
              onClick={() => setSelectedTopic(topic)}
            />
          ))}
        </div>
      </div>

      {/* Modal Detail */}
      <AnimatePresence>
        {selectedTopic && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTopic(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl"
            >
              <button
                onClick={() => setSelectedTopic(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-emerald-50 hover:text-emerald-600 transition-colors z-10"
              >
                <X className="h-6 w-6" />
              </button>

              <div className="h-64 sm:h-80 w-full relative">
                <img
                  src={selectedTopic.image}
                  alt={selectedTopic.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <h2 className="text-3xl font-bold text-white">{selectedTopic.title}</h2>
                </div>
              </div>

              <div className="p-8">
                <div className="prose prose-slate max-w-none">
                  <p className="text-lg text-slate-700 leading-relaxed mb-8">
                    {selectedTopic.content}
                  </p>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Kiến thức quan trọng</h3>
                  <ul className="space-y-4 mb-8">
                    {selectedTopic.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle className="h-6 w-6 text-emerald-500 mr-3 flex-shrink-0" />
                        <span className="text-slate-600">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
                  <h4 className="text-emerald-800 font-bold mb-2">Ví dụ thực tế</h4>
                  <p className="text-emerald-700 text-sm">
                    Trong thực tiễn, việc áp dụng các quy trình này giúp giảm thiểu đáng kể tác động tiêu cực đến hệ sinh thái xung quanh khu vực sản xuất.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Theory;
