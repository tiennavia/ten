import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play, Info, Trash2, Wind, Target, ArrowUpRight } from 'lucide-react';

const GRAVITY = 0.5;
const GROUND_Y = 450;
const BIN_WIDTH = 80;
const ITEM_SIZE = 40;

interface Position {
  x: number;
  y: number;
}

const TossGame = () => {
  const [gameState, setGameState] = useState<'aiming' | 'flying' | 'result'>('aiming');
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [power, setPower] = useState(50);
  const [angle, setAngle] = useState(45);
  const [itemPos, setItemPos] = useState<Position>({ x: 50, y: GROUND_Y - ITEM_SIZE });
  const [binPos, setBinPos] = useState<number>(500);
  const [isCharging, setIsCharging] = useState(false);
  const [resultMessage, setResultMessage] = useState('');
  
  const requestRef = useRef<number>(null);
  const velocityRef = useRef<{ vx: number; vy: number }>({ vx: 0, vy: 0 });
  const chargingIntervalRef = useRef<number>(null);

  // Initialize bin position
  useEffect(() => {
    resetRound();
  }, []);

  const resetRound = () => {
    setBinPos(300 + Math.random() * 400);
    setItemPos({ x: 50, y: GROUND_Y - ITEM_SIZE });
    setGameState('aiming');
    setResultMessage('');
  };

  const startCharging = () => {
    if (gameState !== 'aiming') return;
    setIsCharging(true);
    setPower(0);
    chargingIntervalRef.current = window.setInterval(() => {
      setPower(p => (p >= 100 ? 0 : p + 2));
    }, 20);
  };

  const releaseToss = () => {
    if (!isCharging) return;
    setIsCharging(false);
    if (chargingIntervalRef.current) clearInterval(chargingIntervalRef.current);
    
    launch();
  };

  const launch = () => {
    const rad = (angle * Math.PI) / 180;
    const initialVelocity = power * 0.25;
    velocityRef.current = {
      vx: initialVelocity * Math.cos(rad),
      vy: -initialVelocity * Math.sin(rad)
    };
    setGameState('flying');
    setAttempts(a => a + 1);
  };

  const updatePhysics = () => {
    if (gameState !== 'flying') return;

    setItemPos(prev => {
      const newX = prev.x + velocityRef.current.vx;
      const newY = prev.y + velocityRef.current.vy;
      velocityRef.current.vy += GRAVITY;

      // Check collision with ground
      if (newY >= GROUND_Y - ITEM_SIZE) {
        checkResult(newX);
        return { x: newX, y: GROUND_Y - ITEM_SIZE };
      }

      // Check boundaries
      if (newX > 800) {
        checkResult(newX);
        return { x: newX, y: prev.y };
      }

      return { x: newX, y: newY };
    });

    requestRef.current = requestAnimationFrame(updatePhysics);
  };

  const checkResult = (finalX: number) => {
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
    setGameState('result');

    const hit = finalX + ITEM_SIZE / 2 >= binPos && finalX + ITEM_SIZE / 2 <= binPos + BIN_WIDTH;
    if (hit) {
      setScore(s => s + 1);
      setResultMessage('TUYỆT VỜI! Rác đã vào thùng! 🎉');
    } else {
      setResultMessage('TIẾC QUÁ! Trượt rồi, hãy thử lại nhé! 😅');
    }
  };

  useEffect(() => {
    if (gameState === 'flying') {
      requestRef.current = requestAnimationFrame(updatePhysics);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameState]);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-slate-900 mb-2">Eco-Toss</h1>
          <p className="text-slate-600">Căn chỉnh lực và góc để ném rác vào thùng!</p>
        </div>

        <div className="bg-white rounded-[40px] shadow-xl border border-slate-100 overflow-hidden relative">
          {/* Game Header */}
          <div className="bg-emerald-900 text-white p-6 flex justify-between items-center">
            <div className="flex items-center space-x-8">
              <div className="flex items-center">
                <Trophy className="h-5 w-5 text-amber-400 mr-2" />
                <span className="font-bold text-xl">Điểm: {score}</span>
              </div>
              <div className="flex items-center">
                <Target className="h-5 w-5 text-emerald-400 mr-2" />
                <span className="font-bold text-xl">Lượt: {attempts}</span>
              </div>
            </div>
            <div className="text-sm font-bold text-emerald-400 uppercase tracking-widest">
              Ném rác vào thùng
            </div>
          </div>

          {/* Game Area */}
          <div className="relative h-[500px] bg-sky-50 overflow-hidden border-b border-slate-100">
            {/* Clouds Background */}
            <div className="absolute top-10 left-10 opacity-20"><Wind className="h-12 w-12" /></div>
            <div className="absolute top-20 right-20 opacity-20"><Wind className="h-10 w-10" /></div>

            {/* Ground */}
            <div className="absolute bottom-0 w-full h-[50px] bg-emerald-100 border-t border-emerald-200"></div>

            {/* Trash Bin */}
            <div 
              className="absolute bottom-[50px] transition-all duration-500"
              style={{ left: binPos, width: BIN_WIDTH }}
            >
              <div className="relative">
                <div className="w-full h-24 bg-slate-700 rounded-b-xl relative z-10">
                  <div className="absolute top-0 left-0 w-full h-4 bg-slate-800 rounded-t-sm"></div>
                  <div className="flex justify-center pt-6">
                    <Trash2 className="h-8 w-8 text-slate-500" />
                  </div>
                </div>
                {/* Bin Opening Glow */}
                <div className="absolute -top-2 left-0 w-full h-4 bg-emerald-400/20 blur-md rounded-full"></div>
              </div>
            </div>

            {/* Trash Item */}
            <motion.div
              className="absolute z-20"
              style={{ left: itemPos.x, top: itemPos.y }}
            >
              <div className="w-10 h-10 bg-white rounded-full shadow-md border border-slate-200 flex items-center justify-center">
                <div className="w-6 h-6 bg-slate-200 rounded-full animate-pulse"></div>
              </div>
            </motion.div>

            {/* Aiming Line */}
            {gameState === 'aiming' && (
              <svg className="absolute inset-0 pointer-events-none">
                <line
                  x1={itemPos.x + 20}
                  y1={itemPos.y + 20}
                  x2={itemPos.x + 20 + Math.cos((angle * Math.PI) / 180) * (power + 20)}
                  y2={itemPos.y + 20 - Math.sin((angle * Math.PI) / 180) * (power + 20)}
                  stroke="#10b981"
                  strokeWidth="3"
                  strokeDasharray="5,5"
                  className="opacity-50"
                />
              </svg>
            )}

            {/* Result Overlay */}
            <AnimatePresence>
              {gameState === 'result' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-white/60 backdrop-blur-sm z-30"
                >
                  <h2 className={`text-3xl font-black mb-6 ${resultMessage.includes('TUYỆT VỜI') ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {resultMessage}
                  </h2>
                  <button
                    onClick={resetRound}
                    className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center"
                  >
                    <Play className="h-5 w-5 mr-2" /> Tiếp tục
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="p-8 bg-white grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Angle Control */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-black text-slate-500 uppercase tracking-wider">Góc ném</span>
                <span className="text-lg font-bold text-emerald-600">{angle}°</span>
              </div>
              <input
                type="range"
                min="10"
                max="85"
                value={angle}
                onChange={(e) => setAngle(parseInt(e.target.value))}
                disabled={gameState !== 'aiming'}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* Power Control */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-black text-slate-500 uppercase tracking-wider">Lực ném</span>
                <span className="text-lg font-bold text-rose-600">{power}%</span>
              </div>
              <div className="h-4 bg-slate-100 rounded-full overflow-hidden relative">
                <motion.div
                  className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500"
                  style={{ width: `${power}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-400 text-center uppercase font-bold">Giữ nút ném để sạc lực</p>
            </div>

            {/* Action Button */}
            <div className="flex justify-center">
              <button
                onMouseDown={startCharging}
                onMouseUp={releaseToss}
                onMouseLeave={releaseToss}
                onTouchStart={startCharging}
                onTouchEnd={releaseToss}
                disabled={gameState !== 'aiming'}
                className={`w-full py-6 rounded-3xl font-black text-xl transition-all flex items-center justify-center shadow-lg ${
                  isCharging 
                    ? 'bg-rose-500 text-white scale-95 shadow-rose-200' 
                    : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-200'
                } disabled:opacity-50 disabled:bg-slate-200 disabled:shadow-none`}
              >
                {isCharging ? 'ĐANG SẠC LỰC...' : (
                  <>
                    <ArrowUpRight className="h-6 w-6 mr-2" /> NÉM RÁC!
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-100 rounded-2xl p-6 flex items-start">
          <Info className="h-6 w-6 text-blue-500 mr-4 flex-shrink-0" />
          <div className="text-sm text-blue-800">
            <p className="font-bold mb-1">Hướng dẫn chơi:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Điều chỉnh <strong>Góc ném</strong> bằng thanh trượt (Góc cao ném bổng, góc thấp ném xa).</li>
              <li><strong>Nhấn và giữ</strong> nút "NÉM RÁC" để sạc lực. Thả tay ra đúng lúc để ném.</li>
              <li>Mục tiêu là ném trúng vào thùng rác màu đen ở phía xa.</li>
              <li>Mỗi lần ném thành công, vị trí thùng rác sẽ thay đổi ngẫu nhiên!</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TossGame;
