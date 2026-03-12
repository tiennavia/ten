import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { quizData } from '../data/quizData';
import QuizCard from '../components/QuizCard';
import { Trophy, RefreshCw, ChevronRight, ChevronLeft, AlertCircle } from 'lucide-react';

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<(number | null)[]>(new Array(quizData.length).fill(null));
  const [showResults, setShowResults] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (optionIndex: number) => {
    const newSelected = [...selectedOptions];
    newSelected[currentQuestion] = optionIndex;
    setSelectedOptions(newSelected);
  };

  const nextQuestion = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsFinished(true);
      setShowResults(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOptions(new Array(quizData.length).fill(null));
    setShowResults(false);
    setIsFinished(false);
  };

  const calculateScore = () => {
    return selectedOptions.reduce((score, selected, index) => {
      return selected === quizData[index].answer ? score + 1 : score;
    }, 0);
  };

  if (isFinished) {
    const score = calculateScore();
    const percentage = (score / quizData.length) * 100;

    return (
      <div className="min-h-screen bg-slate-50 py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto bg-white rounded-3xl p-10 shadow-xl text-center border border-slate-100"
        >
          <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <Trophy className="h-12 w-12 text-amber-500" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Kết quả bài thi</h2>
          <p className="text-slate-500 mb-8">Bạn đã hoàn thành bài ôn tập trắc nghiệm môi trường.</p>
          
          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="bg-slate-50 p-6 rounded-2xl">
              <span className="block text-4xl font-black text-emerald-600 mb-1">{score}/{quizData.length}</span>
              <span className="text-sm text-slate-500 font-bold uppercase tracking-wider">Số câu đúng</span>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl">
              <span className="block text-4xl font-black text-blue-600 mb-1">{percentage}%</span>
              <span className="text-sm text-slate-500 font-bold uppercase tracking-wider">Tỷ lệ</span>
            </div>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => setIsFinished(false)}
              className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
            >
              Xem lại đáp án
            </button>
            <button
              onClick={resetQuiz}
              className="w-full py-4 bg-white text-slate-700 border-2 border-slate-100 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center"
            >
              <RefreshCw className="h-5 w-5 mr-2" /> Làm lại bài thi
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900">Trắc nghiệm</h1>
            <p className="text-slate-500">Câu hỏi {currentQuestion + 1} / {quizData.length}</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm flex items-center">
            <AlertCircle className="h-4 w-4 text-emerald-500 mr-2" />
            <span className="text-sm font-bold text-slate-700">Ôn tập kiến thức</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-slate-200 rounded-full mb-10 overflow-hidden">
          <motion.div
            className="h-full bg-emerald-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestion + 1) / quizData.length) * 100}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <QuizCard
              question={quizData[currentQuestion].question}
              options={quizData[currentQuestion].options}
              selectedOption={selectedOptions[currentQuestion]}
              onSelect={handleSelect}
              correctAnswer={quizData[currentQuestion].answer}
              showResult={showResults}
            />
            
            {showResults && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-6 bg-emerald-50 rounded-2xl border border-emerald-100"
              >
                <h4 className="text-emerald-800 font-bold mb-2">Giải thích:</h4>
                <p className="text-emerald-700 text-sm leading-relaxed">
                  {quizData[currentQuestion].explanation}
                </p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between">
          <button
            onClick={prevQuestion}
            disabled={currentQuestion === 0}
            className="px-6 py-3 rounded-2xl font-bold text-slate-600 hover:bg-white hover:shadow-sm disabled:opacity-30 transition-all flex items-center"
          >
            <ChevronLeft className="h-5 w-5 mr-1" /> Câu trước
          </button>
          
          <div className="flex gap-2">
            {quizData.map((_, idx) => (
              <div
                key={idx}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentQuestion ? 'w-6 bg-emerald-500' : 'bg-slate-300'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextQuestion}
            disabled={selectedOptions[currentQuestion] === null}
            className="px-8 py-3 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-100 disabled:opacity-50 transition-all flex items-center"
          >
            {currentQuestion === quizData.length - 1 ? 'Hoàn thành' : 'Câu tiếp'}
            <ChevronRight className="ml-1 h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
