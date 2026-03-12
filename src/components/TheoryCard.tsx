import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface TheoryCardProps {
  title: string;
  description: string;
  image: string;
  onClick: () => void;
}

const TheoryCard: React.FC<TheoryCardProps> = ({ title, description, image, onClick }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer group"
      onClick={onClick}
    >
      <div className="h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
          {title}
        </h3>
        <p className="text-slate-600 text-sm line-clamp-2 mb-4">
          {description}
        </p>
        <div className="flex items-center text-emerald-600 font-semibold text-sm">
          Xem chi tiết <ArrowRight className="ml-1 h-4 w-4" />
        </div>
      </div>
    </motion.div>
  );
};

export default TheoryCard;
