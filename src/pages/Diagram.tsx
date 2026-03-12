import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, ChevronRight, Droplets, Wind, Trash2 } from 'lucide-react';

const diagrams = [
  {
    id: 'water',
    title: 'Hệ thống xử lý nước thải',
    icon: Droplets,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
    steps: [
      { id: 1, name: 'Song chắn rác', desc: 'Loại bỏ các tạp chất kích thước lớn như cành cây, túi nilon để bảo vệ máy bơm.' },
      { id: 2, name: 'Bể lắng cát', desc: 'Loại bỏ cát, sỏi và các hạt vô cơ nặng để tránh mài mòn thiết bị.' },
      { id: 3, name: 'Bể lắng sơ cấp', desc: 'Lắng các chất hữu cơ lơ lửng, giảm tải lượng ô nhiễm cho các bước sau.' },
      { id: 4, name: 'Bể Aerotank', desc: 'Xử lý sinh học hiếu khí bằng bùn hoạt tính để phân hủy chất hữu cơ hòa tan.' },
      { id: 5, name: 'Bể lắng thứ cấp', desc: 'Tách bùn hoạt tính ra khỏi nước sau khi xử lý sinh học.' },
      { id: 6, name: 'Khử trùng', desc: 'Sử dụng Clo, Ozone hoặc UV để tiêu diệt vi khuẩn gây bệnh trước khi xả thải.' },
    ]
  },
  {
    id: 'air',
    title: 'Hệ thống xử lý khí thải',
    icon: Wind,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50',
    steps: [
      { id: 1, name: 'Thu gom khí', desc: 'Hệ thống chụp hút thu gom khí thải tại nguồn phát sinh.' },
      { id: 2, name: 'Lọc bụi sơ cấp', desc: 'Sử dụng xyclon hoặc buồng lắng để loại bỏ bụi kích thước lớn.' },
      { id: 3, name: 'Lọc bụi tĩnh điện', desc: 'Dùng điện trường cao áp để tách các hạt bụi mịn ra khỏi dòng khí.' },
      { id: 4, name: 'Tháp hấp thụ', desc: 'Dùng dung dịch hóa chất để hấp thụ các khí độc hại như SO2, NOx.' },
      { id: 5, name: 'Ống khói', desc: 'Phát tán khí sạch đã qua xử lý vào khí quyển ở độ cao an toàn.' },
    ]
  },
  {
    id: 'waste',
    title: 'Quy trình xử lý rác thải',
    icon: Trash2,
    color: 'text-amber-500',
    bgColor: 'bg-amber-50',
    steps: [
      { id: 1, name: 'Phân loại', desc: 'Tách rác hữu cơ, rác tái chế và rác không tái chế tại nguồn.' },
      { id: 2, name: 'Thu gom', desc: 'Vận chuyển rác từ các điểm tập kết về nhà máy xử lý.' },
      { id: 3, name: 'Ủ phân compost', desc: 'Xử lý rác hữu cơ thành phân bón vi sinh phục vụ nông nghiệp.' },
      { id: 4, name: 'Tái chế', desc: 'Chế biến nhựa, giấy, kim loại thành nguyên liệu sản xuất mới.' },
      { id: 5, name: 'Thiêu đốt', desc: 'Đốt rác không tái chế được để thu hồi năng lượng phát điện.' },
      { id: 6, name: 'Chôn lấp', desc: 'Chôn lấp phần tro xỉ và rác còn lại vào bãi chôn lấp hợp vệ sinh.' },
    ]
  }
];

const Diagram = () => {
  const [activeDiagram, setActiveDiagram] = useState(diagrams[0]);
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-black text-slate-900 mb-4">Sơ đồ Hệ thống Xử lý</h1>
          <p className="text-slate-600">Trực quan hóa các quy trình kỹ thuật trong bảo vệ môi trường.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Tabs */}
          <div className="space-y-4">
            {diagrams.map((d) => (
              <button
                key={d.id}
                onClick={() => {
                  setActiveDiagram(d);
                  setActiveStep(null);
                }}
                className={`w-full text-left p-6 rounded-3xl border-2 transition-all flex items-center ${
                  activeDiagram.id === d.id
                    ? 'bg-white border-emerald-500 shadow-lg shadow-emerald-50'
                    : 'bg-slate-100 border-transparent text-slate-500 hover:bg-white hover:border-slate-200'
                }`}
              >
                <div className={`${d.bgColor} p-3 rounded-2xl mr-4`}>
                  <d.icon className={`h-6 w-6 ${d.color}`} />
                </div>
                <span className="font-bold">{d.title}</span>
              </button>
            ))}
          </div>

          {/* Main Diagram View */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-[40px] p-8 sm:p-12 shadow-sm border border-slate-100 min-h-[600px] flex flex-col">
              <h2 className="text-2xl font-bold text-slate-900 mb-12 flex items-center">
                <activeDiagram.icon className={`h-8 w-8 mr-3 ${activeDiagram.color}`} />
                {activeDiagram.title}
              </h2>

              <div className="flex-grow flex flex-col items-center justify-center">
                <div className="flex flex-wrap justify-center gap-4 sm:gap-8 relative max-w-4xl">
                  {activeDiagram.steps.map((step, index) => (
                    <React.Fragment key={step.id}>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveStep(step.id)}
                        className={`relative z-10 w-32 h-32 sm:w-40 sm:h-40 rounded-3xl border-4 flex flex-col items-center justify-center p-4 text-center transition-all ${
                          activeStep === step.id
                            ? 'bg-emerald-600 border-emerald-400 text-white shadow-xl shadow-emerald-200'
                            : 'bg-white border-slate-100 text-slate-700 hover:border-emerald-200'
                        }`}
                      >
                        <span className={`text-xs font-black mb-2 ${activeStep === step.id ? 'text-emerald-200' : 'text-slate-400'}`}>
                          BƯỚC {step.id}
                        </span>
                        <span className="text-sm font-bold leading-tight">{step.name}</span>
                      </motion.button>
                      
                      {index < activeDiagram.steps.length - 1 && (
                        <div className="hidden sm:flex items-center text-slate-200">
                          <ChevronRight className="h-8 w-8" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {activeStep ? (
                    <motion.div
                      key={activeStep}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="mt-16 p-8 bg-slate-50 rounded-3xl border border-slate-100 max-w-2xl w-full"
                    >
                      <div className="flex items-start">
                        <div className="bg-emerald-500 text-white w-10 h-10 rounded-xl flex items-center justify-center font-black mr-4 flex-shrink-0">
                          {activeStep}
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-slate-900 mb-2">
                            {activeDiagram.steps.find(s => s.id === activeStep)?.name}
                          </h4>
                          <p className="text-slate-600 leading-relaxed">
                            {activeDiagram.steps.find(s => s.id === activeStep)?.desc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-16 flex items-center text-slate-400"
                    >
                      <Info className="h-5 w-5 mr-2" />
                      Click vào từng bước để xem giải thích chi tiết
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Diagram;
