import { motion } from 'motion/react';
import { Star, Trophy, Sparkles, Gift } from 'lucide-react';
import { Button } from './ui/button';

interface RewardModalProps {
  show: boolean;
  score: number;
  level: number;
  onContinue: () => void;
  onBackToMap: () => void;
}

export function RewardModal({ show, score, level, onContinue, onBackToMap }: RewardModalProps) {
  if (!show) return null;

  const stars = Math.min(3, Math.floor(score / 50));
  const achievements = [
    { threshold: 100, title: '数学小能手', emoji: '🎓' },
    { threshold: 200, title: '计算小天才', emoji: '🌟' },
    { threshold: 300, title: '数学小博士', emoji: '👨‍🎓' },
  ];

  const earnedAchievements = achievements.filter(a => score >= a.threshold);
  const latestAchievement = earnedAchievements[earnedAchievements.length - 1];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', duration: 0.8 }}
        className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl"
      >
        {/* Celebration Header */}
        <div className="text-center mb-6">
          <motion.div
            animate={{ rotate: [0, 10, -10, 10, 0] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
            className="inline-block text-8xl mb-4"
          >
            🎉
          </motion.div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            太棒了！
          </h2>
          <p className="text-xl text-gray-600">你完成了第 {level} 关！</p>
        </div>

        {/* Stars Display */}
        <div className="flex justify-center gap-4 mb-6">
          {[1, 2, 3].map((starNum) => (
            <motion.div
              key={starNum}
              initial={{ scale: 0, y: -50 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: starNum * 0.2, type: 'spring' }}
            >
              <Star
                className={`w-20 h-20 ${
                  starNum <= stars
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            </motion.div>
          ))}
        </div>

        {/* Score Display */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: 'spring' }}
          className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-6"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <Trophy className="w-8 h-8 text-yellow-500" />
            <span className="text-2xl font-bold">得分</span>
          </div>
          <div className="text-5xl font-bold text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            {score}
          </div>
        </motion.div>

        {/* Achievement Badge */}
        {latestAchievement && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.8, type: 'spring' }}
            className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-4 mb-6 border-2 border-yellow-400"
          >
            <div className="flex items-center justify-center gap-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="text-4xl"
              >
                {latestAchievement.emoji}
              </motion.div>
              <div>
                <p className="text-sm text-gray-600">获得成就</p>
                <p className="text-xl font-bold text-orange-600">{latestAchievement.title}</p>
              </div>
              <Sparkles className="w-6 h-6 text-yellow-500" />
            </div>
          </motion.div>
        )}

        {/* Buttons */}
        <div className="flex gap-4">
          <Button
            onClick={onBackToMap}
            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white h-14 text-lg rounded-xl"
          >
            返回地图
          </Button>
          <Button
            onClick={onContinue}
            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white h-14 text-lg rounded-xl"
          >
            继续闯关 🚀
          </Button>
        </div>

        {/* Floating Elements */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl"
            initial={{ y: 0, opacity: 1 }}
            animate={{
              y: -200,
              opacity: 0,
              x: [0, (i % 2 === 0 ? 20 : -20), 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
            style={{
              left: `${20 + i * 15}%`,
              top: '80%',
            }}
          >
            {['⭐', '✨', '🎈', '🌟', '💫', '🎁'][i]}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
