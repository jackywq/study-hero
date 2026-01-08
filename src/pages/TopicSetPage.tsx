import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Zap, Target, Hash, Play } from 'lucide-react'
import { useStore } from '@/store/useStore'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

const TopicSetPage: React.FC = () => {
  const navigate = useNavigate()
  const { topicSettings, setTopicSettings, setIsLoading } = useStore()
  const [localTopic, setLocalTopic] = useState(topicSettings.topic)
  const [localDifficulty, setLocalDifficulty] = useState(topicSettings.difficulty)
  const [localCount, setLocalCount] = useState(topicSettings.count)
  
  const difficulties = [
    { value: 'simple', label: '简单', description: '基础知识点，适合初学者', icon: '🌱' },
    { value: 'medium', label: '中等', description: '进阶知识点，适合有一定基础', icon: '🌿' },
    { value: 'hard', label: '困难', description: '高级知识点，适合深入学习', icon: '🌳' }
  ]
  
  const topicSuggestions = [
    'JavaScript基础语法',
    'React开发实战',
    '数据结构算法',
    '英语四六级词汇',
    '高等数学微积分',
    'Python编程入门',
    '机器学习基础',
    '数据库设计原理'
  ]
  
  const handleStartQuiz = async () => {
    if (!localTopic.trim()) {
      alert('请输入学习主题')
      return
    }
    
    setTopicSettings({
      topic: localTopic,
      difficulty: localDifficulty,
      count: localCount
    })
    
    setIsLoading(true)
    
    // 模拟AI生成题目
    setTimeout(() => {
      const mockQuestions = Array.from({ length: localCount }, (_, index) => ({
        id: `q${index + 1}`,
        question: `这是关于"${localTopic}"的第${index + 1}个问题，难度为${localDifficulty === 'simple' ? '简单' : localDifficulty === 'medium' ? '中等' : '困难'}。`,
        options: ['选项A', '选项B', '选项C', '选项D'],
        correctAnswer: Math.floor(Math.random() * 4),
        explanation: `这是问题${index + 1}的详细解析，解释了为什么正确答案是这个选项。`,
        difficulty: localDifficulty
      }))
      
      setIsLoading(false)
      navigate('/quiz', { state: { questions: mockQuestions } })
    }, 2000)
  }
  
  return (
    <div className="min-h-screen p-4">
      {/* 头部 */}
      <div className="flex items-center mb-6">
        <button 
          onClick={() => navigate('/')}
          className="mr-4 p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl font-bold text-white">设置学习主题</h1>
      </div>
      
      {/* 主题输入 */}
      <Card className="mb-6 bg-white bg-opacity-90 backdrop-blur-sm">
        <div className="flex items-center mb-4">
          <Zap className="w-5 h-5 text-primary-500 mr-2" />
          <h2 className="text-lg font-semibold text-gray-800">学习主题</h2>
        </div>
        <input
          type="text"
          placeholder="输入你想学习的主题，如：JavaScript基础"
          value={localTopic}
          onChange={(e) => setLocalTopic(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 mb-4"
        />
        <div className="flex flex-wrap gap-2">
          {topicSuggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => setLocalTopic(suggestion)}
              className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm hover:bg-primary-200 transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </Card>
      
      {/* 难度选择 */}
      <Card className="mb-6 bg-white bg-opacity-90 backdrop-blur-sm">
        <div className="flex items-center mb-4">
          <Target className="w-5 h-5 text-secondary-500 mr-2" />
          <h2 className="text-lg font-semibold text-gray-800">难度选择</h2>
        </div>
        <div className="space-y-3">
          {difficulties.map((diff) => (
            <div
              key={diff.value}
              onClick={() => setLocalDifficulty(diff.value as any)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                localDifficulty === diff.value
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                <div className="text-2xl mr-3">{diff.icon}</div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-800">{diff.label}</div>
                  <div className="text-sm text-gray-600">{diff.description}</div>
                </div>
                {localDifficulty === diff.value && (
                  <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
      
      {/* 题目数量 */}
      <Card className="mb-6 bg-white bg-opacity-90 backdrop-blur-sm">
        <div className="flex items-center mb-4">
          <Hash className="w-5 h-5 text-green-500 mr-2" />
          <h2 className="text-lg font-semibold text-gray-800">题目数量</h2>
        </div>
        <div className="text-center mb-4">
          <div className="text-3xl font-bold text-primary-500 mb-2">{localCount}</div>
          <div className="text-sm text-gray-600">道题目</div>
        </div>
        <input
          type="range"
          min="5"
          max="20"
          value={localCount}
          onChange={(e) => setLocalCount(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>5道</span>
          <span>20道</span>
        </div>
      </Card>
      
      {/* 开始按钮 */}
      <div className="mb-6">
        <Button 
          onClick={handleStartQuiz}
          size="lg"
          className="w-full"
        >
          <Play className="w-5 h-5 mr-2" />
          开始闯关
        </Button>
      </div>
      
      {/* 设置预览 */}
      <Card className="bg-white bg-opacity-90 backdrop-blur-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">设置预览</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">主题：</span>
            <span className="font-medium text-gray-800">{localTopic || '未设置'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">难度：</span>
            <span className="font-medium text-gray-800">
              {localDifficulty === 'simple' ? '简单' : localDifficulty === 'medium' ? '中等' : '困难'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">题目数量：</span>
            <span className="font-medium text-gray-800">{localCount} 道</span>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default TopicSetPage