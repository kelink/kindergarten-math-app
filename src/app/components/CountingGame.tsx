import { useState, useEffect } from 'react';
import { Star, Check, X } from 'lucide-react';
import { Button } from './ui/button';
import { RewardModal } from './RewardModal';

interface CountingGameProps {
  onBack: () => void;
}

export function CountingGame({ onBack }: CountingGameProps) {
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showReward, setShowReward] = useState(false);

  // Generate random counting question
  const generateQuestion = () => {
    return Math.min(5 + level, 15);
  };

  const [targetCount, setTargetCount] = useState(generateQuestion());

  const generateOptions = () => {
    const options = [targetCount];
    while (options.length < 3) {
      const randomNum = Math.max(1, targetCount + Math.floor(Math.random() * 5) - 2);
      if (!options.includes(randomNum)) {
        options.push(randomNum);
      }
    }
    return options.sort(() => Math.random() - 0.5);
  };

  const [options, setOptions] = useState(generateOptions());

  const handleAnswer = (answer: number) => {
    setSelectedAnswer(answer);
    const correct = answer === targetCount;
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore(score + 10);
      setTimeout(() => {
        // 每完成5关显示奖励
        if (level % 5 === 0) {
          setShowReward(true);
        } else {
          setLevel(level + 1);
          nextQuestion();
        }
      }, 1500);
    } else {
      setTimeout(() => {
        setShowFeedback(false);
        setSelectedAnswer(null);
      }, 1500);
    }
  };

  const nextQuestion = () => {
    const newCount = generateQuestion();
    setTargetCount(newCount);
    setSelectedAnswer(null);
    setShowFeedback(false);
    
    const newOptions = [newCount];
    while (newOptions.length < 3) {
      const randomNum = Math.max(1, newCount + Math.floor(Math.random() * 5) - 2);
      if (!newOptions.includes(randomNum)) {
        newOptions.push(randomNum);
      }
    }
    setOptions(newOptions.sort(() => Math.random() - 0.5));
  };

  const handleContinue = () => {
    setShowReward(false);
    setLevel(level + 1);
    nextQuestion();
  };

  const handleBackToMap = () => {
    setShowReward(false);
    onBack();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-100 to-pink-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <Button onClick={onBack} className="bg-white text-purple-600 hover:bg-purple-50">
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
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6">
          <h2 className="text-center mb-8">数一数有多少个？</h2>
          
          {/* Objects to count */}
          <div className="flex flex-wrap justify-center gap-4 mb-8 min-h-[200px] items-center">
            {Array.from({ length: targetCount }).map((_, index) => (
              <div
                key={index}
                className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full shadow-lg flex items-center justify-center text-white animate-[bounce_0.5s_ease-in-out]"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                🎈
              </div>
            ))}
          </div>

          {/* Answer Options */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
            {options.map((option) => (
              <button
                key={option}
                onClick={() => !showFeedback && handleAnswer(option)}
                disabled={showFeedback}
                className={`h-24 rounded-2xl text-3xl font-bold transition-all transform hover:scale-105 ${
                  selectedAnswer === option
                    ? isCorrect
                      ? 'bg-green-500 text-white'
                      : 'bg-red-500 text-white'
                    : 'bg-gradient-to-br from-yellow-300 to-orange-400 text-white hover:shadow-xl'
                } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback */}
        {showFeedback && (
          <div className="text-center">
            {isCorrect ? (
              <div className="flex items-center justify-center gap-3 text-green-600">
                <Check className="w-12 h-12" />
                <span className="text-3xl font-bold">太棒了！</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-3 text-red-600">
                <X className="w-12 h-12" />
                <span className="text-3xl font-bold">再试一次！</span>
              </div>
            )}
          </div>
        )}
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