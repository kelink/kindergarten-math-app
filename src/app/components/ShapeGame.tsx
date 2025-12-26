import { useState } from 'react';
import { Star, Check, X } from 'lucide-react';
import { Button } from './ui/button';
import { RewardModal } from './RewardModal';

interface ShapeGameProps {
  onBack: () => void;
}

interface Shape {
  name: string;
  svg: JSX.Element;
  color: string;
}

const shapes: Shape[] = [
  {
    name: '圆形',
    svg: <circle cx="60" cy="60" r="50" />,
    color: '#FF6B6B'
  },
  {
    name: '正方形',
    svg: <rect x="10" y="10" width="100" height="100" />,
    color: '#4ECDC4'
  },
  {
    name: '三角形',
    svg: <polygon points="60,10 10,110 110,110" />,
    color: '#FFE66D'
  },
  {
    name: '星形',
    svg: <polygon points="60,5 75,45 115,45 85,70 95,110 60,85 25,110 35,70 5,45 45,45" />,
    color: '#95E1D3'
  },
  {
    name: '心形',
    svg: <path d="M60,100 C60,100 10,70 10,45 C10,25 25,15 40,15 C50,15 60,25 60,25 C60,25 70,15 80,15 C95,15 110,25 110,45 C110,70 60,100 60,100 Z" />,
    color: '#F38181'
  }
];

export function ShapeGame({ onBack }: ShapeGameProps) {
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [currentShapeIndex, setCurrentShapeIndex] = useState(Math.floor(Math.random() * shapes.length));
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [selectedShape, setSelectedShape] = useState<string | null>(null);
  const [showReward, setShowReward] = useState(false);

  const handleShapeClick = (shapeName: string) => {
    if (showFeedback) return;
    
    setSelectedShape(shapeName);
    const correct = shapeName === shapes[currentShapeIndex].name;
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore(score + 20);
      setTimeout(() => {
        // 每完成5关显示奖励
        if (level % 5 === 0) {
          setShowReward(true);
        } else {
          nextQuestion();
        }
      }, 1500);
    } else {
      setTimeout(() => {
        setShowFeedback(false);
        setSelectedShape(null);
      }, 1500);
    }
  };

  const nextQuestion = () => {
    setCurrentShapeIndex(Math.floor(Math.random() * shapes.length));
    setShowFeedback(false);
    setSelectedShape(null);
    setLevel(level + 1);
  };

  const handleContinue = () => {
    setShowReward(false);
    nextQuestion();
  };

  const handleBackToMap = () => {
    setShowReward(false);
    onBack();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-teal-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <Button onClick={onBack} className="bg-white text-green-600 hover:bg-green-50">
            返回
          </Button>
          <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg">
            <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
            <span className="font-bold text-xl">{score}</span>
          </div>
          <div className="bg-white px-6 py-3 rounded-full shadow-lg">
            <span className="font-bold text-xl">第 {level} 关</span>
          </div>
        </div>

        {/* Game Area */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <h2 className="text-center mb-8">这是什么形状？</h2>
          
          {/* Current Shape Display */}
          <div className="flex justify-center mb-12">
            <div className="bg-gray-50 p-8 rounded-3xl shadow-inner">
              <svg width="200" height="200" className="animate-[pulse_2s_ease-in-out_infinite]">
                <g fill={shapes[currentShapeIndex].color}>
                  {shapes[currentShapeIndex].svg}
                </g>
              </svg>
            </div>
          </div>

          {/* Shape Options */}
          <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto">
            {shapes.map((shape) => (
              <button
                key={shape.name}
                onClick={() => handleShapeClick(shape.name)}
                disabled={showFeedback}
                className={`p-6 rounded-2xl transition-all transform hover:scale-105 ${
                  selectedShape === shape.name
                    ? isCorrect
                      ? 'bg-green-500'
                      : 'bg-red-500'
                    : 'bg-gradient-to-br from-indigo-300 to-purple-400 hover:shadow-xl'
                } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <svg width="100" height="100" className="mx-auto mb-3">
                  <g fill="white">
                    {shape.svg}
                  </g>
                </svg>
                <p className="text-white font-bold text-xl">{shape.name}</p>
              </button>
            ))}
          </div>

          {/* Feedback */}
          {showFeedback && (
            <div className="text-center mt-8">
              {isCorrect ? (
                <div className="flex items-center justify-center gap-3 text-green-600">
                  <Check className="w-12 h-12" />
                  <span className="text-3xl font-bold">答对了！你真棒！</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3 text-red-600">
                  <X className="w-12 h-12" />
                  <span className="text-3xl font-bold">再想想看！</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Reward Modal */}
      <RewardModal
        show={showReward}
        score={score}
        level={level}
        onContinue={handleContinue}
        onBackToMap={handleBackToMap}
      />
    </div>
  );
}