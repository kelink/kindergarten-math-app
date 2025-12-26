import { motion } from 'motion/react';
import { Star, Lock, CheckCircle, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

interface Level {
  id: number;
  game: 'counting' | 'addition' | 'subtraction' | 'shapes' | 'compare';
  title: string;
  emoji: string;
  unlocked: boolean;
  completed: boolean;
  stars: number;
}

interface LevelMapProps {
  onSelectLevel: (game: 'counting' | 'addition' | 'subtraction' | 'shapes' | 'compare') => void;
  onBack: () => void;
  totalScore: number;
}

export function LevelMap({ onSelectLevel, onBack, totalScore }: LevelMapProps) {
  const levels: Level[] = [
    { id: 1, game: 'counting', title: '数一数', emoji: '🎈', unlocked: true, completed: false, stars: 0 },
    { id: 2, game: 'addition', title: '加法乐园', emoji: '➕', unlocked: true, completed: false, stars: 0 },
    { id: 3, game: 'subtraction', title: '减法天地', emoji: '➖', unlocked: true, completed: false, stars: 0 },
    { id: 4, game: 'shapes', title: '形状认知', emoji: '⭐', unlocked: true, completed: false, stars: 0 },
    { id: 5, game: 'compare', title: '比大小', emoji: '⚖️', unlocked: true, completed: false, stars: 0 },
    { id: 6, game: 'counting', title: '高级数数', emoji: '🎯', unlocked: totalScore >= 100, completed: false, stars: 0 },
    { id: 7, game: 'addition', title: '加法挑战', emoji: '🚀', unlocked: totalScore >= 200, completed: false, stars: 0 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 via-purple-200 to-pink-200 p-6 relative overflow-hidden">
      {/* Floating Clouds */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-6xl opacity-50"
          animate={{
            x: [0, 100, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            left: `${i * 20}%`,
            top: `${10 + i * 15}%`,
          }}
        >
          ☁️
        </motion.div>
      ))}

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <Button onClick={onBack} className="bg-white text-purple-600 hover:bg-purple-50 shadow-lg">
            返回首页
          </Button>
          <div className="bg-white px-8 py-4 rounded-full shadow-lg">
            <div className="flex items-center gap-3">
              <Trophy className="w-8 h-8 text-yellow-500" />
              <div>
                <p className="text-sm text-gray-600">总分</p>
                <p className="text-2xl font-bold text-purple-600">{totalScore}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Title */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            🎮 闯关地图 🎮
          </h1>
          <p className="text-xl text-gray-700">选择关卡，开始你的数学冒险！</p>
        </motion.div>

        {/* Level Path */}
        <div className="relative">
          {/* Curved Path SVG */}
          <svg className="absolute inset-0 w-full h-full -z-10" style={{ height: '800px' }}>
            <motion.path
              d="M 100 100 Q 300 150, 500 100 T 900 150 Q 700 250, 500 300 T 100 400 Q 300 450, 500 500"
              stroke="white"
              strokeWidth="8"
              fill="none"
              strokeDasharray="20 10"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2 }}
            />
          </svg>

          {/* Levels */}
          <div className="relative" style={{ height: '800px' }}>
            {levels.map((level, index) => {
              const positions = [
                { top: '5%', left: '10%' },
                { top: '15%', left: '45%' },
                { top: '10%', left: '80%' },
                { top: '35%', left: '70%' },
                { top: '50%', left: '30%' },
                { top: '70%', left: '60%' },
              ];

              return (
                <motion.div
                  key={level.id}
                  className="absolute"
                  style={positions[index]}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: index * 0.2, type: 'spring' }}
                >
                  <div className="relative">
                    {/* Level Number Badge */}
                    <motion.div
                      className="absolute -top-4 -right-4 bg-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg shadow-lg z-10"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {level.id}
                    </motion.div>

                    {/* Level Card */}
                    <button
                      onClick={() => level.unlocked && onSelectLevel(level.game)}
                      disabled={!level.unlocked}
                      className={`relative w-40 h-40 rounded-3xl shadow-2xl transition-all transform hover:scale-110 ${
                        level.unlocked
                          ? 'bg-gradient-to-br from-white to-purple-50 cursor-pointer hover:shadow-purple-300'
                          : 'bg-gray-300 cursor-not-allowed opacity-50'
                      }`}
                    >
                      {/* Lock or Check Icon */}
                      {!level.unlocked && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <Lock className="w-8 h-8 text-gray-600" />
                        </div>
                      )}
                      {level.completed && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <CheckCircle className="w-8 h-8 text-green-500 fill-green-500" />
                        </div>
                      )}

                      {/* Emoji */}
                      <motion.div
                        className="text-6xl mb-2"
                        animate={level.unlocked ? { y: [0, -10, 0] } : {}}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        {level.emoji}
                      </motion.div>

                      {/* Title */}
                      <p className="font-bold text-lg text-gray-800">{level.title}</p>

                      {/* Stars */}
                      {level.unlocked && (
                        <div className="flex justify-center gap-1 mt-2">
                          {[1, 2, 3].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= level.stars
                                  ? 'text-yellow-400 fill-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      )}

                      {/* Sparkles for unlocked levels */}
                      {level.unlocked && (
                        <>
                          <motion.div
                            className="absolute -top-2 -right-2"
                            animate={{ scale: [1, 1.5, 1], rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <Sparkles className="w-5 h-5 text-yellow-400" />
                          </motion.div>
                          <motion.div
                            className="absolute -bottom-2 -left-2"
                            animate={{ scale: [1, 1.5, 1], rotate: -360 }}
                            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                          >
                            <Sparkles className="w-5 h-5 text-pink-400" />
                          </motion.div>
                        </>
                      )}
                    </button>

                    {/* Unlock Hint */}
                    {!level.unlocked && (
                      <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-4 py-2 rounded-full shadow-lg text-sm">
                        需要 {level.id === 5 ? '100' : '200'} 分解锁
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Achievement Display */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12 bg-white rounded-3xl shadow-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-center mb-6 text-purple-600">
            🏆 我的成就 🏆
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {[
              { title: '初学者', emoji: '🎓', threshold: 0 },
              { title: '小能手', emoji: '⭐', threshold: 100 },
              { title: '小天才', emoji: '🌟', threshold: 200 },
              { title: '小博士', emoji: '👨‍🎓', threshold: 300 },
              { title: '小教授', emoji: '👑', threshold: 500 },
              { title: '数学大师', emoji: '🏆', threshold: 1000 },
            ].map((achievement) => (
              <div
                key={achievement.title}
                className={`p-4 rounded-2xl text-center ${
                  totalScore >= achievement.threshold
                    ? 'bg-gradient-to-br from-yellow-100 to-orange-100 border-2 border-yellow-400'
                    : 'bg-gray-100 opacity-50'
                }`}
              >
                <div className="text-4xl mb-2">{achievement.emoji}</div>
                <p className="font-bold text-sm">{achievement.title}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Trophy({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}