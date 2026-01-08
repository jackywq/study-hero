import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Clock, Check, X, BookOpen, RotateCcw } from "lucide-react";
import { useStore } from "@/store/useStore";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ProgressBar from "@/components/ui/ProgressBar";

const QuizPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { quizState, startQuiz, answerQuestion, nextQuestion, completeQuiz } =
    useStore();

  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isAnswered, setIsAnswered] = useState(false);

  const questions = location.state?.questions || quizState.questions;
  const currentQuestion = questions[quizState.currentQuestionIndex];

  useEffect(() => {
    if (questions.length > 0 && quizState.questions.length === 0) {
      startQuiz(questions);
    }
  }, []);

  useEffect(() => {
    if (!showResult && !isAnswered && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isAnswered) {
      handleAnswer(-1); // 超时未作答
    }
  }, [timeLeft, showResult, isAnswered]);

  const handleAnswer = (answerIndex: number) => {
    if (isAnswered) return;

    setSelectedAnswer(answerIndex);
    setIsAnswered(true);
    setShowResult(true);
    answerQuestion(answerIndex);
  };

  const handleNext = () => {
    if (quizState.currentQuestionIndex < questions.length - 1) {
      nextQuestion();
      setSelectedAnswer(null);
      setShowResult(false);
      setIsAnswered(false);
      setTimeLeft(30);
    } else {
      // 完成测试
      const record = completeQuiz();
      navigate("/result", { state: { record } });
    }
  };

  const getAnswerResult = () => {
    if (selectedAnswer === -1) return { correct: false, text: "超时未作答" };
    const correct = selectedAnswer === currentQuestion.correctAnswer;
    return {
      correct,
      text: correct ? "回答正确！" : "回答错误",
    };
  };

  const result = getAnswerResult();

  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4">
      {/* 头部 */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate("/")}
          className="p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div className="text-white font-semibold">
          第 {quizState.currentQuestionIndex + 1} 题 / 共 {questions.length} 题
        </div>
        <div className="flex items-center text-white">
          <Clock className="w-4 h-4 mr-1" />
          <span className={timeLeft <= 10 ? "text-red-300" : ""}>
            {timeLeft}s
          </span>
        </div>
      </div>

      {/* 进度条 */}
      <ProgressBar
        current={quizState.currentQuestionIndex + 1}
        total={questions.length}
        className="mb-6"
      />

      {/* 题目卡片 */}
      <Card className="mb-6 bg-white bg-opacity-95 backdrop-blur-sm animate-slide-in">
        <div className="text-center mb-6">
          <div className="text-sm text-gray-500 mb-2">
            难度：
            {currentQuestion.difficulty === "simple"
              ? "简单"
              : currentQuestion.difficulty === "medium"
              ? "中等"
              : "困难"}
          </div>
          <h2 className="text-xl font-bold text-gray-800 leading-relaxed">
            {currentQuestion.question}
          </h2>
        </div>

        <div className="space-y-3">
          {currentQuestion.options.map((option: string, index: number) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === currentQuestion.correctAnswer;
            const showCorrect = showResult && isCorrect;
            const showWrong = showResult && isSelected && !isCorrect;

            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={isAnswered}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-300 ${
                  showCorrect
                    ? "border-green-500 bg-green-50 text-green-800"
                    : showWrong
                    ? "border-red-500 bg-red-50 text-red-800"
                    : isSelected
                    ? "border-primary-500 bg-primary-50 text-primary-800"
                    : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                } ${isAnswered ? "cursor-not-allowed" : "cursor-pointer"}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{option}</span>
                  {showCorrect && <Check className="w-5 h-5 text-green-500" />}
                  {showWrong && <X className="w-5 h-5 text-red-500" />}
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      {/* 结果显示 */}
      {showResult && (
        <Card
          className={`mb-6 bg-white bg-opacity-95 backdrop-blur-sm animate-bounce-in ${
            result.correct ? "border-green-500" : "border-red-500"
          }`}
        >
          <div className="flex items-center mb-3">
            {result.correct ? (
              <Check className="w-6 h-6 text-green-500 mr-2" />
            ) : (
              <X className="w-6 h-6 text-red-500 mr-2" />
            )}
            <span
              className={`font-semibold ${
                result.correct ? "text-green-800" : "text-red-800"
              }`}
            >
              {result.text}
            </span>
          </div>

          {!result.correct && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <BookOpen className="w-4 h-4 text-gray-600 mr-2" />
                <span className="font-medium text-gray-800">知识点解析</span>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>
          )}
        </Card>
      )}

      {/* 下一题按钮 */}
      {isAnswered && (
        <div className="animate-slide-in">
          <Button onClick={handleNext} size="lg" className="w-full mb-4">
            {quizState.currentQuestionIndex < questions.length - 1
              ? "下一题"
              : "查看成绩"}
          </Button>

          {selectedAnswer !== currentQuestion.correctAnswer && (
            <Button
              variant="outline"
              onClick={() => {
                setSelectedAnswer(null);
                setShowResult(false);
                setIsAnswered(false);
                setTimeLeft(30);
              }}
              className="w-full"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              重新作答
            </Button>
          )}
        </div>
      )}

      {/* 底部占位 */}
      <div className="h-20"></div>
    </div>
  );
};

export default QuizPage;
