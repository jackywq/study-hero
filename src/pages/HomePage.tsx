import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Trophy, Clock, Users, Play, Settings } from "lucide-react";
import { useStore } from "@/store/useStore";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { learningRecords, topicSettings, setTopicSettings } = useStore();
  const [quickTopic, setQuickTopic] = useState("");

  const hotTopics = [
    { id: "1", name: "人工智能基础", learners: 1234, icon: "🤖" },
    { id: "2", name: "JavaScript进阶", learners: 856, icon: "💻" },
    { id: "3", name: "数据结构与算法", learners: 672, icon: "📊" },
    { id: "4", name: "英语语法精讲", learners: 543, icon: "🗣️" },
  ];

  const todayStats = {
    studyTime: 45,
    completedQuizzes: 3,
    streakDays: 7,
  };

  const handleQuickStart = () => {
    if (quickTopic.trim()) {
      setTopicSettings({ ...topicSettings, topic: quickTopic });
      navigate("/topic-set");
    }
  };

  const handleTopicSelect = (topicName: string) => {
    setTopicSettings({ ...topicSettings, topic: topicName });
    navigate("/topic-set");
  };

  return (
    <div className="min-h-screen p-4">
      {/* 头部 */}
      <div className="flex justify-between items-center mb-6">
        <div className="text-left">
          <h1 className="text-2xl font-bold text-white mb-1">学习英雄</h1>
          <p className="text-white text-opacity-80">让学习变得更有趣</p>
        </div>
        <button
          onClick={() => navigate("/profile")}
          className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all"
        >
          <Settings className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* 今日统计 */}
      <Card className="mb-6 bg-white bg-opacity-90 backdrop-blur-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">今日学习</h2>
          <Clock className="w-5 h-5 text-primary-500" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-500">
              {todayStats.studyTime}
            </div>
            <div className="text-sm text-gray-600">分钟</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary-500">
              {todayStats.completedQuizzes}
            </div>
            <div className="text-sm text-gray-600">闯关</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-500">
              {todayStats.streakDays}
            </div>
            <div className="text-sm text-gray-600">连续</div>
          </div>
        </div>
      </Card>

      {/* 快速开始 */}
      <Card className="mb-6 bg-white bg-opacity-90 backdrop-blur-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">快速开始</h3>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="输入你想学习的主题..."
            value={quickTopic}
            onChange={(e) => setQuickTopic(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            onKeyPress={(e) => e.key === "Enter" && handleQuickStart()}
          />
          <Button onClick={handleQuickStart} size="md">
            <Play className="w-4 h-4 mr-2" />
            开始
          </Button>
        </div>
      </Card>

      {/* 热门主题 */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-white">热门主题</h3>
          <Users className="w-5 h-5 text-white text-opacity-80" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {hotTopics.map((topic) => (
            <Card
              key={topic.id}
              onClick={() => handleTopicSelect(topic.name)}
              className="bg-white bg-opacity-90 backdrop-blur-sm p-4"
            >
              <div className="text-2xl mb-2">{topic.icon}</div>
              <div className="font-medium text-gray-800 mb-1 text-sm">
                {topic.name}
              </div>
              <div className="text-xs text-gray-500">
                {topic.learners} 人学习
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* 学习记录 */}
      {learningRecords.length > 0 && (
        <Card className="bg-white bg-opacity-90 backdrop-blur-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">最近学习</h3>
            <Trophy className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="space-y-3">
            {learningRecords.slice(0, 3).map((record) => (
              <div
                key={record.id}
                className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <div className="font-medium text-gray-800 text-sm">
                    {record.topic}
                  </div>
                  <div className="text-xs text-gray-500">
                    {record.correctCount}/{record.totalQuestions} 正确
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-primary-500">
                    {record.score}分
                  </div>
                  <div className="text-xs text-gray-500">
                    {Math.floor(record.duration / 60)}分钟
                  </div>
                </div>
              </div>
            ))}
          </div>
          {learningRecords.length > 3 && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/record")}
              className="w-full mt-4"
            >
              查看全部记录
            </Button>
          )}
        </Card>
      )}

      {/* 底部导航 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white bg-opacity-95 backdrop-blur-sm border-t border-gray-200">
        <div className="flex justify-around py-3">
          <button className="flex flex-col items-center text-primary-500">
            <BookOpen className="w-6 h-6 mb-1" />
            <span className="text-xs">首页</span>
          </button>
          <button
            onClick={() => navigate("/record")}
            className="flex flex-col items-center text-gray-500 hover:text-primary-500"
          >
            <Trophy className="w-6 h-6 mb-1" />
            <span className="text-xs">记录</span>
          </button>
          <button
            onClick={() => navigate("/profile")}
            className="flex flex-col items-center text-gray-500 hover:text-primary-500"
          >
            <Users className="w-6 h-6 mb-1" />
            <span className="text-xs">我的</span>
          </button>
        </div>
      </div>

      {/* 底部占位 */}
      <div className="h-20"></div>
    </div>
  );
};

export default HomePage;
