import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Heart, Play, RotateCcw, Info, Apple, Wine, Battery, FileText, Trash2 } from 'lucide-react';

type WasteType = 'organic' | 'recyclable' | 'hazardous';

interface WasteItem {
  id: number;
  name: string;
  type: WasteType;
  icon: React.ElementType;
  x: number;
  y: number;
  speed: number;
}

const WASTE_ITEMS: Omit<WasteItem, 'id' | 'x' | 'y' | 'speed'>[] = [
  { name: 'Lõi táo', type: 'organic', icon: Apple },
  { name: 'Vỏ chuối', type: 'organic', icon: Apple },
  { name: 'Chai nhựa', type: 'recyclable', icon: Wine },
  { name: 'Lon nhôm', type: 'recyclable', icon: Wine },
  { name: 'Giấy vụn', type: 'recyclable', icon: FileText },
  { name: 'Pin cũ', type: 'hazardous', icon: Battery },
  { name: 'Bóng đèn', type: 'hazardous', icon: Battery },
];

const BINS = [
  { type: 'organic' as WasteType, label: 'Hữu cơ', color: 'bg-emerald-500', icon: Trash2 },
  { type: 'recyclable' as WasteType, label: 'Tái chế', color: 'bg-blue-500', icon: Trash2 },
  { type: 'hazardous' as WasteType, label: 'Nguy hại', color: 'bg-red-500', icon: Trash2 },
];

const Game = () => {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [items, setItems] = useState<WasteItem[]>([]);
  const gameContainerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(null);
  const lastTimeRef = useRef<number>(0);

  const spawnItem = () => {
    if (!gameContainerRef.current) return;
    const containerWidth = gameContainerRef.current.offsetWidth;
    const randomWaste = WASTE_ITEMS[Math.floor(Math.random() * WASTE_ITEMS.length)];
    
    const newItem: WasteItem = {
      ...randomWaste,
      id: Date.now() + Math.random(),
      x: Math.random() * (containerWidth - 60),
      y: -50,
      speed: 1.2 + Math.random() * 1.5 + (score / 20), // Speed increases with score
    };
    
    setItems(prev => [...prev, newItem]);
  };

  const updateGame = (time: number) => {
    if (gameState !== 'playing') return;

    if (time - lastTimeRef.current > 2000 - Math.min(score * 15, 1200)) {
      spawnItem();
      lastTimeRef.current = time;
    }

    setItems(prev => {
      const updated = prev.map(item => ({ ...item, y: item.y + item.speed }));
      
      // Check for items that fell off
      const missed = updated.filter(item => item.y > 600);
      if (missed.length > 0) {
        setLives(l => {
          const newLives = l - missed.length;
          if (newLives <= 0) setGameState('gameover');
          return Math.max(0, newLives);
        });
      }

      return updated.filter(item => item.y <= 600);
    });

    requestRef.current = requestAnimationFrame(updateGame);
  };

  useEffect(() => {
    if (gameState === 'playing') {
      requestRef.current = requestAnimationFrame(updateGame);
    } else {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameState, score]);

  const startGame = () => {
    setScore(0);
    setLives(3);
    setItems([]);
    setGameState('playing');
    lastTimeRef.current = performance.now();
  };

  const handleSort = (itemId: number, binType: WasteType) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    if (item.type === binType) {
      setScore(s => s + 1);
      setItems(prev => prev.filter(i => i.id !== itemId));
    } else {
      setLives(l => {
        const newLives = l - 1;
        if (newLives <= 0) setGameState('gameover');
        return newLives;
      });
      setItems(prev => prev.filter(i => i.id !== itemId));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-slate-900 mb-2">Eco-Sorter</h1>
          <p className="text-slate-600">Phân loại rác thải đúng cách để bảo vệ môi trường!</p>
        </div>

        <div className="bg-white rounded-[40px] shadow-xl border border-slate-100 overflow-hidden relative">
          {/* Game Header */}
          <div className="bg-slate-900 text-white p-6 flex justify-between items-center">
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <Trophy className="h-5 w-5 text-amber-400 mr-2" />
                <span className="font-bold text-xl">{score}</span>
              </div>
              <div className="flex items-center">
                {[...Array(3)].map((_, i) => (
                  <Heart
                    key={i}
                    className={`h-5 w-5 mr-1 ${i < lives ? 'text-red-500 fill-current' : 'text-slate-600'}`}
                  />
                ))}
              </div>
            </div>
            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">
              Phân loại rác
            </div>
          </div>

          {/* Game Area */}
          <div 
            ref={gameContainerRef}
            className="relative h-[500px] bg-emerald-50/30 overflow-hidden"
          >
            {gameState === 'idle' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-20">
                <div className="bg-emerald-100 p-6 rounded-full mb-6">
                  <Trash2 className="h-16 w-16 text-emerald-600" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Sẵn sàng chưa?</h2>
                <p className="text-slate-600 mb-8 max-w-xs text-center">
                  Click vào thùng rác đúng màu khi rác đang rơi để ghi điểm. Đừng để rác rơi xuống đất!
                </p>
                <button
                  onClick={startGame}
                  className="px-10 py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center"
                >
                  <Play className="h-5 w-5 mr-2" /> Bắt đầu chơi
                </button>
              </div>
            )}

            {gameState === 'gameover' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-md z-20 text-white">
                <h2 className="text-5xl font-black mb-2 text-red-400">GAME OVER</h2>
                <p className="text-xl mb-8">Bạn đã đạt được {score} điểm!</p>
                <button
                  onClick={startGame}
                  className="px-10 py-4 bg-white text-slate-900 rounded-2xl font-bold hover:bg-emerald-50 transition-all flex items-center"
                >
                  <RotateCcw className="h-5 w-5 mr-2" /> Chơi lại
                </button>
              </div>
            )}

            {/* Falling Items */}
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1, x: item.x, y: item.y }}
                  exit={{ opacity: 0, scale: 1.5 }}
                  className="absolute w-16 h-16 bg-white rounded-2xl shadow-md border border-slate-100 flex flex-col items-center justify-center p-2 cursor-pointer group"
                >
                  <item.icon className="h-8 w-8 text-slate-600 group-hover:text-emerald-500 transition-colors" />
                  <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase">{item.name}</span>
                  
                  {/* Quick Sort Buttons on Hover */}
                  <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-30">
                    {BINS.map(bin => (
                      <button
                        key={bin.type}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSort(item.id, bin.type);
                        }}
                        className={`${bin.color} w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform`}
                      >
                        <bin.icon className="h-4 w-4" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Game Bins (Footer) */}
          <div className="bg-white p-8 border-t border-slate-100 grid grid-cols-3 gap-4">
            {BINS.map((bin) => (
              <div
                key={bin.type}
                className="flex flex-col items-center"
              >
                <div className={`${bin.color} w-full py-6 rounded-2xl flex flex-col items-center justify-center text-white shadow-sm relative overflow-hidden group`}>
                  <bin.icon className="h-8 w-8 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="font-black uppercase tracking-wider text-sm">{bin.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-amber-50 border border-amber-100 rounded-2xl p-6 flex items-start">
          <Info className="h-6 w-6 text-amber-500 mr-4 flex-shrink-0" />
          <div className="text-sm text-amber-800">
            <p className="font-bold mb-1">Hướng dẫn chơi:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Rác sẽ rơi từ trên xuống.</li>
              <li>Di chuột vào rác và chọn thùng rác tương ứng để phân loại.</li>
              <li>Phân loại đúng được +1 điểm. Sai hoặc để rác rơi mất 1 mạng.</li>
              <li>Tốc độ sẽ tăng dần theo thời gian!</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Game;
