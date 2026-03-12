import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Leaf, BookOpen, HelpCircle, Layout, Share2, FileText, ArrowRight, ShieldCheck, Globe, Zap, Gamepad2, Target } from 'lucide-react';

const Home = () => {
  const features = [
    { name: 'Lý thuyết', path: '/theory', icon: BookOpen, color: 'bg-blue-500', desc: 'Hệ thống kiến thức nền tảng' },
    { name: 'Trắc nghiệm', path: '/quiz', icon: HelpCircle, color: 'bg-emerald-500', desc: 'Kiểm tra trình độ của bạn' },
    { name: 'Flashcard', path: '/flashcards', icon: Layout, color: 'bg-amber-500', desc: 'Học nhanh các khái niệm' },
    { name: 'Phân loại rác', path: '/game', icon: Gamepad2, color: 'bg-rose-500', desc: 'Game phân loại rác rơi' },
    { name: 'Ném rác', path: '/toss-game', icon: Target, color: 'bg-indigo-500', desc: 'Căn lực ném rác vào thùng' },
    { name: 'Sơ đồ xử lý', path: '/diagrams', icon: Share2, color: 'bg-purple-500', desc: 'Trực quan hóa quy trình' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-white">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-sm font-bold mb-6"
            >
              <Leaf className="h-4 w-4 mr-2" />
              Học tập vì tương lai xanh
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight mb-6 leading-tight"
            >
              Ôn tập kiến thức <span className="text-emerald-600">Môi trường</span> hiệu quả
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-600 mb-10 leading-relaxed"
            >
              Nền tảng học tập trực tuyến dành cho sinh viên chuyên ngành môi trường. Tổng hợp lý thuyết, trắc nghiệm và sơ đồ hệ thống xử lý hiện đại.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/theory"
                className="w-full sm:w-auto px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center"
              >
                Bắt đầu học ngay <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/quiz"
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border-2 border-slate-100 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center"
              >
                Làm bài trắc nghiệm
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={feature.path} className="block group">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-emerald-100 transition-all h-full">
                  <div className={`${feature.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.name}</h3>
                  <p className="text-slate-500 text-sm">{feature.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats/Info Section */}
      <section className="py-20 bg-emerald-900 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8 leading-tight">Tại sao nên chọn EcoLearn?</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-emerald-800 p-3 rounded-xl mr-4">
                    <ShieldCheck className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Kiến thức chuẩn hóa</h4>
                    <p className="text-emerald-100/70">Nội dung được biên soạn dựa trên giáo trình đại học chuyên ngành môi trường.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-emerald-800 p-3 rounded-xl mr-4">
                    <Globe className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Cập nhật thực tế</h4>
                    <p className="text-emerald-100/70">Luôn cập nhật các công nghệ xử lý và quy định pháp luật mới nhất.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-emerald-800 p-3 rounded-xl mr-4">
                    <Zap className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Học nhanh, nhớ lâu</h4>
                    <p className="text-emerald-100/70">Phương pháp học qua flashcard và trắc nghiệm giúp ghi nhớ kiến thức hiệu quả.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-emerald-800/50 rounded-3xl p-8 backdrop-blur-sm border border-emerald-700">
                <img 
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000" 
                  alt="Environment" 
                  className="rounded-2xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Leaf className="h-6 w-6 text-emerald-500" />
            <span className="text-xl font-bold text-slate-900">EcoLearn</span>
          </div>
          <p className="text-slate-500 text-sm">© 2024 EcoLearn - Nền tảng ôn tập kiến thức môi trường cho sinh viên.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
