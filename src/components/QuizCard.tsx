import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

interface QuizCardProps {
  question: string;
  options: string[];
  selectedOption: number | null;
  onSelect: (index: number) => void;
  correctAnswer: number;
  showResult: boolean;
}

const QuizCard: React.FC<QuizCardProps> = ({
  question,
  options,
  selectedOption,
  onSelect,
  correctAnswer,
  showResult,
}) => {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
      <h3 className="text-xl font-bold text-slate-900 mb-8 leading-snug">
        {question}
      </h3>
      <div className="space-y-4">
        {options.map((option, index) => {
          let buttonClass = "w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between ";
          
          if (showResult) {
            if (index === correctAnswer) {
              buttonClass += "border-emerald-500 bg-emerald-50 text-emerald-700 font-semibold";
            } else if (index === selectedOption) {
              buttonClass += "border-red-500 bg-red-50 text-red-700 font-semibold";
            } else {
              buttonClass += "border-slate-100 text-slate-400";
            }
          } else {
            if (index === selectedOption) {
              buttonClass += "border-emerald-500 bg-emerald-50 text-emerald-700 font-semibold";
            } else {
              buttonClass += "border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/30 text-slate-700";
            }
          }

          return (
            <button
              key={index}
              disabled={showResult}
              onClick={() => onSelect(index)}
              className={buttonClass}
            >
              <span className="flex items-center">
                <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center mr-4 text-sm font-bold">
                  {String.fromCharCode(65 + index)}
                </span>
                {option}
              </span>
              {showResult && index === correctAnswer && (
                <CheckCircle2 className="h-6 w-6 text-emerald-500" />
              )}
              {showResult && index === selectedOption && index !== correctAnswer && (
                <XCircle className="h-6 w-6 text-red-500" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuizCard;
