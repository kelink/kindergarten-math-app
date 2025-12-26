import { useState } from 'react';
import { Star, Check, X } from 'lucide-react';
import { Button } from './ui/button';
import { RewardModal } from './RewardModal';

interface CompareGameProps {
  onBack: () => void;
}

export function CompareGame({ onBack }: CompareGameProps) {
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showReward, setShowReward] = useState(false);

  const generateNumbers = () => {
    const max = Math.min(10 + level, 20);
    const num1 = Math.floor(Math.random() * max) + 1;
    let num2 = Math.floor(Math.random() * max) + 1;
    
    // Ensure numbers are different
    while (num1 === num2) {
      num2 = Math.floor(Math.random() * max) + 1;
    }
    
    return { num1, num2 };
  };

  const [numbers, setNumbers] = useState(generateNumbers());

  const handleAnswer = (answer: string) => {
    if (showFeedback) return;

    setSelectedAnswer(answer);
    let correct = false;

    if (answer === '>' && numbers.num1 > numbers.num2) correct = true;
    if (answer === '<' && numbers.num1 < numbers.num2) correct = true;
    if (answer === '=' && numbers.num1 === numbers.num2) correct = true;

    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore(score + 10);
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
        setSelectedAnswer(null);
      }, 1500);
    }
  };

  const nextQuestion = () => {
    setNumbers(generateNumbers());
    setShowFeedback(false);
    setSelectedAnswer(null);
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
    <div className="min-h-screen bg-gradient-to-b from-orange-100 to-yellow-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <Button onClick={onBack} className="bg-white text-orange-600 hover:bg-orange-50">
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
          <h2 className="text-center mb-8">比一比哪个大？</h2>
          
          {/* Numbers Display */}
          <div className="flex items-center justify-center gap-12 mb-12">
            <div className="flex flex-col items-center">
              <div className="bg-gradient-to-br from-blue-400 to-blue-600 text-white w-32 h-32 rounded-3xl flex items-center justify-center shadow-xl">
                <span className="text-6xl font-bold">{numbers.num1}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 justify-center max-w-[200px]">
                {Array.from({ length: Math.min(numbers.num1, 10) }).map((_, i) => (
                  <div key={i} className="w-8 h-8 bg-blue-400 rounded-full"></div>
                ))}
                {numbers.num1 > 10 && (
                  <div className="w-full text-center text-sm text-gray-600">
                    还有 {numbers.num1 - 10} 个...
                  </div>
                )}
              </div>
            </div>

            <div className="text-6xl font-bold text-gray-400">?</div>

            <div className="flex flex-col items-center">
              <div className="bg-gradient-to-br from-pink-400 to-pink-600 text-white w-32 h-32 rounded-3xl flex items-center justify-center shadow-xl">
                <span className="text-6xl font-bold">{numbers.num2}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 justify-center max-w-[200px]">
                {Array.from({ length: Math.min(numbers.num2, 10) }).map((_, i) => (
                  <div key={i} className="w-8 h-8 bg-pink-400 rounded-full"></div>
                ))}
                {numbers.num2 > 10 && (
                  <div className="w-full text-center text-sm text-gray-600">
                    还有 {numbers.num2 - 10} 个...
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Answer Options */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
            {['>', '<', '='].map((symbol) => (
              <button
                key={symbol}
                onClick={() => handleAnswer(symbol)}
                disabled={showFeedback}
                className={`h-24 rounded-2xl text-5xl font-bold transition-all transform hover:scale-105 ${
                  selectedAnswer === symbol
                    ? isCorrect
                      ? 'bg-green-500 text-white'
                      : 'bg-red-500 text-white'
                    : 'bg-gradient-to-br from-purple-300 to-indigo-400 text-white hover:shadow-xl'
                } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                {symbol === '>' ? '大于 >' : symbol === '<' ? '小于 <' : '等于 ='}
              </button>
            ))}
          </div>

          {/* Feedback */}
          {showFeedback && (
            <div className="text-center mt-8">
              {isCorrect ? (
                <div className="flex items-center justify-center gap-3 text-green-600">
                  <Check className="w-12 h-12" />
                  <span className="text-3xl font-bold">太聪明了！</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3 text-red-600">
                  <X className="w-12 h-12" />
                  <span className="text-3xl font-bold">再仔细看看！</span>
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