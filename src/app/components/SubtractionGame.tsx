import { useState } from 'react';
import { Star, Check, X } from 'lucide-react';
import { Button } from './ui/button';
import { RewardModal } from './RewardModal';

interface SubtractionGameProps {
  onBack: () => void;
}

export function SubtractionGame({ onBack }: SubtractionGameProps) {
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showReward, setShowReward] = useState(false);

  const generateQuestion = () => {
    const maxNum = Math.min(5 + level, 10);
    const num1 = Math.floor(Math.random() * maxNum) + 3; // 确保第一个数字较大
    const num2 = Math.floor(Math.random() * (num1 - 1)) + 1; // 确保第二个数字小于第一个
    return { num1, num2 };
  };

  const [question, setQuestion] = useState(generateQuestion());
  const correctAnswer = question.num1 - question.num2;

  const generateOptions = () => {
    const options = [correctAnswer];
    while (options.length < 4) {
      const randomNum = Math.max(0, correctAnswer + Math.floor(Math.random() * 6) - 3);
      if (!options.includes(randomNum) && randomNum >= 0) {
        options.push(randomNum);
      }
    }
    return options.sort(() => Math.random() - 0.5);
  };

  const [options, setOptions] = useState(generateOptions());

  const handleAnswer = (answer: number) => {
    setSelectedAnswer(answer);
    const correct = answer === correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore(score + 15);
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
    const newQuestion = generateQuestion();
    setQuestion(newQuestion);
    const newCorrectAnswer = newQuestion.num1 - newQuestion.num2;
    
    const newOptions = [newCorrectAnswer];
    while (newOptions.length < 4) {
      const randomNum = Math.max(0, newCorrectAnswer + Math.floor(Math.random() * 6) - 3);
      if (!newOptions.includes(randomNum) && randomNum >= 0) {
        newOptions.push(randomNum);
      }
    }
    setOptions(newOptions.sort(() => Math.random() - 0.5));
    setSelectedAnswer(null);
    setShowFeedback(false);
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
    <div className="min-h-screen bg-gradient-to-b from-red-100 to-orange-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <Button onClick={onBack} className="bg-white text-red-600 hover:bg-red-50">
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
          <h2 className="text-center mb-8">减法练习</h2>
          
          {/* Question Display */}
          <div className="flex items-center justify-center gap-6 mb-12">
            <div className="flex flex-col items-center gap-2">
              <div className="text-6xl font-bold text-red-600">{question.num1}</div>
              <div className="flex gap-1">
                {Array.from({ length: question.num1 }).map((_, i) => (
                  <div key={i} className="w-8 h-8 bg-red-400 rounded-full"></div>
                ))}
              </div>
            </div>
            
            <div className="text-6xl font-bold text-gray-600">−</div>
            
            <div className="flex flex-col items-center gap-2">
              <div className="text-6xl font-bold text-orange-600">{question.num2}</div>
              <div className="flex gap-1">
                {Array.from({ length: question.num2 }).map((_, i) => (
                  <div key={i} className="w-8 h-8 bg-orange-400 rounded-full"></div>
                ))}
              </div>
            </div>
            
            <div className="text-6xl font-bold text-gray-600">=</div>
            <div className="text-6xl font-bold text-purple-600">?</div>
          </div>

          {/* Answer Options */}
          <div className="grid grid-cols-4 gap-4 max-w-3xl mx-auto">
            {options.map((option) => (
              <button
                key={option}
                onClick={() => !showFeedback && handleAnswer(option)}
                disabled={showFeedback}
                className={`h-24 rounded-2xl text-4xl font-bold transition-all transform hover:scale-105 ${
                  selectedAnswer === option
                    ? isCorrect
                      ? 'bg-green-500 text-white'
                      : 'bg-red-500 text-white'
                    : 'bg-gradient-to-br from-red-300 to-orange-400 text-white hover:shadow-xl'
                } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                {option}
              </button>
            ))}
          </div>

          {/* Feedback */}
          {showFeedback && (
            <div className="text-center mt-8">
              {isCorrect ? (
                <div className="flex items-center justify-center gap-3 text-green-600">
                  <Check className="w-12 h-12" />
                  <span className="text-3xl font-bold">太棒了！答对了！</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3 text-red-600">
                  <X className="w-12 h-12" />
                  <span className="text-3xl font-bold">加油，再试一次！</span>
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
