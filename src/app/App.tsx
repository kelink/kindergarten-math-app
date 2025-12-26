import { useState } from 'react';
import { Sparkles, Calculator, Shapes, Scale, Hash, Minus, Map } from 'lucide-react';
import { CountingGame } from './components/CountingGame';
import { AdditionGame } from './components/AdditionGame';
import { SubtractionGame } from './components/SubtractionGame';
import { ShapeGame } from './components/ShapeGame';
import { CompareGame } from './components/CompareGame';
import { LevelMap } from './components/LevelMap';

type GameType = 'menu' | 'levelMap' | 'counting' | 'addition' | 'subtraction' | 'shapes' | 'compare';

export default function App() {
  const [currentGame, setCurrentGame] = useState<GameType>('menu');
  const [totalScore, setTotalScore] = useState(0);

  const games = [
    {
      id: 'counting' as GameType,
      title: '数一数',
      description: '练习数数',
      icon: Hash,
      color: 'from-purple-400 to-pink-400',
      bgColor: 'bg-purple-100'
    },
    {
      id: 'addition' as GameType,
      title: '加法乐园',
      description: '学习加法',
      icon: Calculator,
      color: 'from-blue-400 to-cyan-400',
      bgColor: 'bg-blue-100'
    },
    {
      id: 'subtraction' as GameType,
      title: '减法天地',
      description: '学习减法',
      icon: Minus,
      color: 'from-red-400 to-orange-400',
      bgColor: 'bg-red-100'
    },
    {
      id: 'shapes' as GameType,
      title: '形状认知',
      description: '认识形状',
      icon: Shapes,
      color: 'from-green-400 to-teal-400',
      bgColor: 'bg-green-100'
    },
    {
      id: 'compare' as GameType,
      title: '比大小',
      description: '比较数字',
      icon: Scale,
      color: 'from-orange-400 to-yellow-400',
      bgColor: 'bg-orange-100'
    }
  ];

  if (currentGame === 'levelMap') {
    return (
      <LevelMap
        onSelectLevel={(game) => setCurrentGame(game)}
        onBack={() => setCurrentGame('menu')}
        totalScore={totalScore}
      />
    );
  }

  if (currentGame === 'counting') {
    return <CountingGame onBack={() => setCurrentGame('levelMap')} />;
  }

  if (currentGame === 'addition') {
    return <AdditionGame onBack={() => setCurrentGame('levelMap')} />;
  }

  if (currentGame === 'subtraction') {
    return <SubtractionGame onBack={() => setCurrentGame('levelMap')} />;
  }

  if (currentGame === 'shapes') {
    return <ShapeGame onBack={() => setCurrentGame('levelMap')} />;
  }

  if (currentGame === 'compare') {
    return <CompareGame onBack={() => setCurrentGame('levelMap')} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200">
      {/* Header */}
      <div className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-center gap-3">
            <Sparkles className="w-10 h-10 text-yellow-500 fill-yellow-500" />
            <h1 className="text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">
              快乐数学乐园
            </h1>
            <Sparkles className="w-10 h-10 text-yellow-500 fill-yellow-500" />
          </div>
          <p className="text-center text-gray-600 mt-2">适合大班6岁小朋友的趣味数学</p>
        </div>
      </div>

      {/* Hero Section with Image */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-8">
          <img 
            src="https://images.unsplash.com/photo-1723750592050-e973050b6ee1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGtpbmRlcmdhcnRlbiUyMGNoaWxkcmVufGVufDF8fHx8MTc2NjY1MjU4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Happy children learning"
            className="w-full h-64 object-cover"
          />
          <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50">
            <h2 className="text-center text-2xl text-purple-700 mb-2">欢迎来到数学世界！</h2>
            <p className="text-center text-gray-600">
              选择你喜欢的游戏，开始快乐学习吧！
            </p>
          </div>
        </div>

        {/* Level Map Button */}
        <button
          onClick={() => setCurrentGame('levelMap')}
          className="w-full mb-6 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105 cursor-pointer group"
        >
          <div className="flex items-center justify-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-white/30 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:animate-bounce">
              <Map className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-3xl mb-2">🎮 闯关地图 🎮</h3>
              <p className="text-xl text-white/90">开始你的数学冒险之旅！</p>
            </div>
            <div className="text-5xl opacity-0 group-hover:opacity-100 transition-opacity">
              🚀
            </div>
          </div>
        </button>

        {/* Game Selection Grid */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">或直接选择游戏</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {games.map((game) => {
              const Icon = game.icon;
              return (
                <button
                  key={game.id}
                  onClick={() => setCurrentGame(game.id)}
                  className={`${game.bgColor} rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer group`}
                >
                  <div className="flex items-center gap-6">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${game.color} flex items-center justify-center shadow-lg group-hover:animate-bounce`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="font-bold text-2xl text-gray-800 mb-2">{game.title}</h3>
                      <p className="text-gray-600">{game.description}</p>
                    </div>
                    <div className="text-4xl opacity-0 group-hover:opacity-100 transition-opacity">
                      👉
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fun Facts Section */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h3 className="text-center font-bold text-2xl text-purple-700 mb-6">学习小贴士 📚</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl">
              <div className="text-3xl mb-3">🎯</div>
              <h4 className="font-bold text-lg mb-2">每天练习</h4>
              <p className="text-gray-600">每天玩10-15分钟，数学会越来越好哦！</p>
            </div>
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-6 rounded-2xl">
              <div className="text-3xl mb-3">⭐</div>
              <h4 className="font-bold text-lg mb-2">积极思考</h4>
              <p className="text-gray-600">答错了没关系，多想一想再试一次！</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-teal-50 p-6 rounded-2xl">
              <div className="text-3xl mb-3">🎨</div>
              <h4 className="font-bold text-lg mb-2">快乐学习</h4>
              <p className="text-gray-600">在游戏中学习，让数学变得有趣！</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-6 rounded-2xl">
              <div className="text-3xl mb-3">🏆</div>
              <h4 className="font-bold text-lg mb-2">收集星星</h4>
              <p className="text-gray-600">答对题目获得星星，你能得多少颗？</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
