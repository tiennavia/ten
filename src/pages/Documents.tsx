import React from 'react';
import { motion } from 'motion/react';
import { FileText, Video, Link as LinkIcon, Download, ExternalLink, Play } from 'lucide-react';

const documents = [
  {
    id: 1,
    title: 'Giáo trình Quản lý Môi trường Đại cương',
    type: 'PDF',
    size: '4.2 MB',
    icon: FileText,
    color: 'text-red-500',
    bgColor: 'bg-red-50',
    link: '#'
  },
  {
    id: 2,
    title: 'Slide bài giảng: Công nghệ Xử lý Nước thải',
    type: 'Slide',
    size: '12.5 MB',
    icon: FileText,
    color: 'text-amber-500',
    bgColor: 'bg-amber-50',
    link: '#'
  },
  {
    id: 3,
    title: 'Video: Quy trình vận hành nhà máy xử lý rác thải',
    type: 'Video',
    duration: '15:30',
    icon: Video,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
    link: '#'
  },
  {
    id: 4,
    title: 'Luật Bảo vệ Môi trường 2020 (Văn bản hợp nhất)',
    type: 'Link',
    source: 'Thư viện Pháp luật',
    icon: LinkIcon,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50',
    link: '#'
  },
  {
    id: 5,
    title: 'Tài liệu hướng dẫn phân loại rác tại nguồn',
    type: 'PDF',
    size: '1.8 MB',
    icon: FileText,
    color: 'text-red-500',
    bgColor: 'bg-red-50',
    link: '#'
  },
  {
    id: 6,
    title: 'Khóa học online: Biến đổi khí hậu và Thích ứng',
    type: 'Video',
    duration: '10 bài học',
    icon: Video,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
    link: '#'
  }
];

const Documents = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 mb-4">Tài liệu Học tập</h1>
          <p className="text-slate-600">
            Kho tài liệu tổng hợp giúp bạn đào sâu kiến thức và cập nhật các quy định mới nhất.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map((doc, index) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`${doc.bgColor} p-4 rounded-2xl`}>
                  <doc.icon className={`h-8 w-8 ${doc.color}`} />
                </div>
                <span className="px-3 py-1 bg-slate-100 text-slate-500 text-xs font-black rounded-full uppercase tracking-wider">
                  {doc.type}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                {doc.title}
              </h3>
              
              <p className="text-slate-500 text-sm mb-8">
                {doc.size || doc.duration || doc.source}
              </p>

              <div className="flex items-center gap-3">
                {doc.type === 'Video' ? (
                  <button className="flex-grow flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all">
                    <Play className="h-4 w-4 fill-current" /> Xem ngay
                  </button>
                ) : doc.type === 'Link' ? (
                  <button className="flex-grow flex items-center justify-center gap-2 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all">
                    <ExternalLink className="h-4 w-4" /> Truy cập
                  </button>
                ) : (
                  <button className="flex-grow flex items-center justify-center gap-2 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all">
                    <Download className="h-4 w-4" /> Tải về
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 bg-emerald-900 rounded-[40px] p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800 rounded-full -mr-32 -mt-32 opacity-50"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Bạn có tài liệu hay muốn chia sẻ?</h2>
            <p className="text-emerald-100/70 mb-8 max-w-xl mx-auto">
              Hãy đóng góp tài liệu của bạn để cộng đồng sinh viên môi trường cùng phát triển.
            </p>
            <button className="px-8 py-4 bg-white text-emerald-900 rounded-2xl font-bold hover:bg-emerald-50 transition-all">
              Đóng góp ngay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Documents;
