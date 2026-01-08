import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Trophy, Target, RotateCcw, Home, BookOpen } from "lucide-react";
import { LearningRecord } from "@/types";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const ResultPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const record: LearningRecord = location.state?.record;

  if (!record) {
    navigate("/");
    return null;
  }

  const accuracy = Math.round(
    (record.correctCount / record.totalQuestions) * 100
  );
  const timePerQuestion = Math.round(record.duration / record.totalQuestions);

  const getScoreLevel = (score: number) => {
    if (score >= 90)
      return {
        level: "优秀",
        color: "text-green-500",
        bgColor: "bg-green-100",
      };
    if (score >= 80)
      return { level: "良好", color: "text-blue-500", bgColor: "bg-blue-100" };
    if (score >= 60)
      return {
        level: "及格",
        color: "text-yellow-500",
        bgColor: "bg-yellow-100",
      };
    return { level: "需努力", color: "text-red-500", bgColor: "bg-red-100" };
  };

  const scoreLevel = getScoreLevel(record.score);

  return (
    <div className="min-h-screen p-4">
      {/* 头部 */}
      <div className="text-center mb-6">
        <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-3" />
        <h1 className="text-2xl font-bold text-white mb-2">闯关完成！</h1>
        <p className="text-white text-opacity-80">恭喜你完成了本次学习挑战</p>
      </div>

      {/* 成绩卡片 */}
      <Card className="mb-6 bg-white bg-opacity-95 backdrop-blur-sm text-center">
        <div
          className={`inline-flex items-center px-4 py-2 rounded-full ${scoreLevel.bgColor} ${scoreLevel.color} mb-4`}
        >
          <span className="font-semibold">{scoreLevel.level}</span>
        </div>

        <div className="text-6xl font-bold text-gray-800 mb-2">
          {record.score}
        </div>
        <div className="text-lg text-gray-600 mb-6">分</div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-500">
              {accuracy}%
            </div>
            <div className="text-sm text-gray-600">正确率</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary-500">
              {record.correctCount}
            </div>
            <div className="text-sm text-gray-600">正确数</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-500">
              {timePerQuestion}s
            </div>
            <div className="text-sm text-gray-600">平均用时</div>
          </div>
        </div>
      </Card>

      {/* 统计信息 */}
      <Card className="mb-6 bg-white bg-opacity-95 backdrop-blur-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Target className="w-5 h-5 text-primary-500 mr-2" />
          详细统计
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">学习主题</span>
            <span className="font-medium text-gray-800">{record.topic}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">题目总数</span>
            <span className="font-medium text-gray-800">
              {record.totalQuestions} 道
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">正确答题</span>
            <span className="font-medium text-green-600">
              {record.correctCount} 道
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">错误答题</span>
            <span className="font-medium text-red-600">
              {record.totalQuestions - record.correctCount} 道
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">总用时</span>
            <span className="font-medium text-gray-800">
              {Math.floor(record.duration / 60)}分{record.duration % 60}秒
            </span>
          </div>
        </div>
      </Card>

      {/* 错题回顾 */}
      {record.questions.some((q) => !q.isCorrect) && (
        <Card className="mb-6 bg-white bg-opacity-95 backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <BookOpen className="w-5 h-5 text-red-500 mr-2" />
            错题回顾
          </h3>
          <div className="space-y-3">
            {record.questions
              .filter((q) => !q.isCorrect)
              .slice(0, 3)
              .map((question, index) => (
                <div key={index} className="p-3 bg-red-50 rounded-lg">
                  <div className="text-sm text-gray-800 mb-2">
                    {question.question}
                  </div>
                  <div className="text-xs text-gray-600">
                    正确答案：选项{question.correctAnswer + 1}
                  </div>
                </div>
              ))}
          </div>
          {record.questions.filter((q) => !q.isCorrect).length > 3 && (
            <Button
              variant="outline"
              size="sm"
              className="w-full mt-4"
              onClick={() =>
                navigate("/review", {
                  state: {
                    questions: record.questions.filter((q) => !q.isCorrect),
                  },
                })
              }
            >
              查看全部错题
            </Button>
          )}
        </Card>
      )}

      {/* 操作按钮 */}
      <div className="space-y-3">
        <Button
          onClick={() => navigate("/topic-set")}
          size="lg"
          className="w-full"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          再次挑战
        </Button>

        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" onClick={() => navigate("/record")}>
            <BookOpen className="w-4 h-4 mr-2" />
            学习记录
          </Button>

          <Button variant="outline" onClick={() => navigate("/")}>
            <Home className="w-4 h-4 mr-2" />
            返回首页
          </Button>
        </div>
      </div>

      {/* 底部占位 */}
      <div className="h-20"></div>
    </div>
  );
};

export default ResultPage;
