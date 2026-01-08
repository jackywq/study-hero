import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, Trophy, Clock, Target, TrendingUp, ArrowLeft } from 'lucide-react'
import { useStore } from '@/store/useStore'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import ProgressBar from '@/components/ui/ProgressBar'

const RecordPage: React.FC = () => {
  const navigate = useNavigate()
  const { learningRecords } = useStore()
  const [activeTab, setActiveTab] = useState<'records' | 'stats'>('records')
  
  // 统计数据
  const totalQuizzes = learningRecords.length
  const averageScore = totalQuizzes > 0 
    ? Math.round(learningRecords.reduce((sum, record) => sum + record.score, 0) / totalQuizzes)
    : 0
  const totalTime = learningRecords.reduce((sum, record) => sum + record.duration, 0)
  const totalQuestions = learningRecords.reduce((sum, record) => sum + record.totalQuestions, 0)
  const correctQuestions = learningRecords.reduce((sum, record) => sum + record.correctCount, 0)
  
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-500'
    if (score >= 80) return 'text-blue-500'
    if (score >= 60) return 'text-yellow-500'
    return 'text-red-500'
  }
  
  const getScoreBadge = (score: number) => {
    if (score >= 90) return '🏆'
    if (score >= 80) return '🥈'
    if (score >= 60) return '🥉'
    return '💪'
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
        <h1 className="text-xl font-bold text-white">学习记录</h1>
      </div>
      
      {/* 统计概览 */}
      <Card className="mb-6 bg-white bg-opacity-90 backdrop-blur-sm">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-500">{totalQuizzes}</div>
            <div className="text-sm text-gray-600">总闯关数</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${getScoreColor(averageScore)}`}>{averageScore}</div>
            <div className="text-sm text-gray-600">平均分</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary-500">{Math.floor(totalTime / 60)}</div>
            <div className="text-sm text-gray-600">总时长(分)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-500">
              {totalQuestions > 0 ? Math.round((correctQuestions / totalQuestions) * 100) : 0}%
            </div>
            <div className="text-sm text-gray-600">总正确率</div>
          </div>
        </div>
      </Card>
      
      {/* 标签切换 */}
      <div className="flex mb-6 bg-white bg-opacity-20 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('records')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            activeTab === 'records'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-white text-opacity-80 hover:text-opacity-100'
          }`}
        >
          <Calendar className="w-4 h-4 inline mr-2" />
          学习记录
        </button>
        <button
          onClick={() => setActiveTab('stats')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            activeTab === 'stats'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-white text-opacity-80 hover:text-opacity-100'
          }`}
        >
          <TrendingUp className="w-4 h-4 inline mr-2" />
          统计分析
        </button>
      </div>
      
      {/* 学习记录 */}
      {activeTab === 'records' && (
        <div className="space-y-4">
          {learningRecords.length === 0 ? (
            <Card className="bg-white bg-opacity-90 backdrop-blur-sm text-center py-12">
              <Trophy className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">还没有学习记录</h3>
              <p className="text-gray-500 mb-6">开始你的第一次学习挑战吧！</p>
              <Button onClick={() => navigate('/topic-set')}>
                开始学习
              </Button>
            </Card>
          ) : (
            learningRecords.map((record) => (
              <Card key={record.id} className="bg-white bg-opacity-90 backdrop-blur-sm">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">{record.topic}</h3>
                    <div className="text-sm text-gray-500">
                      {record.createdAt.toLocaleDateString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getScoreColor(record.score)}`}>
                      {getScoreBadge(record.score)} {record.score}
                    </div>
                    <div className="text-sm text-gray-500">分</div>
                  </div>
                </div>
                
                <div className="mb-3">
                  <ProgressBar 
                    current={record.correctCount} 
                    total={record.totalQuestions}
                    showText={false}
                    color={record.score >= 80 ? 'success' : 'warning'}
                  />
                </div>
                
                <div className="flex justify-between text-sm text-gray-600">
                  <span>正确：{record.correctCount}/{record.totalQuestions}</span>
                  <span>用时：{Math.floor(record.duration / 60)}分{record.duration % 60}秒</span>
                </div>
              </Card>
            ))
          )}
        </div>
      )}
      
      {/* 统计分析 */}
      {activeTab === 'stats' && (
        <div className="space-y-4">
          <Card className="bg-white bg-opacity-90 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 text-primary-500 mr-2" />
              学习趋势
            </h3>
            <div className="h-32 bg-gray-100 rounded-lg flex items-center justify-center">
              <span className="text-gray-500">学习趋势图表</span>
            </div>
          </Card>
          
          <Card className="bg-white bg-opacity-90 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Target className="w-5 h-5 text-secondary-500 mr-2" />
              学科分布
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">JavaScript</span>
                <div className="flex items-center">
                  <div className="w-20 h-2 bg-gray-200 rounded-full mr-2">
                    <div className="w-3/4 h-2 bg-primary-500 rounded-full"></div>
                  </div>
                  <span className="text-sm text-gray-600">75%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">React</span>
                <div className="flex items-center">
                  <div className="w-20 h-2 bg-gray-200 rounded-full mr-2">
                    <div className="w-1/2 h-2 bg-secondary-500 rounded-full"></div>
                  </div>
                  <span className="text-sm text-gray-600">50%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">算法</span>
                <div className="flex items-center">
                  <div className="w-20 h-2 bg-gray-200 rounded-full mr-2">
                    <div className="w-1/4 h-2 bg-green-500 rounded-full"></div>
                  </div>
                  <span className="text-sm text-gray-600">25%</span>
                </div>
              </div>
            </div>
          </Card>
          
          <Card className="bg-white bg-opacity-90 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Clock className="w-5 h-5 text-green-500 mr-2" />
              学习时长统计
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">今日学习</span>
                <span className="font-medium text-gray-800">45分钟</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">本周学习</span>
                <span className="font-medium text-gray-800">5小时20分钟</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">累计学习</span>
                <span className="font-medium text-gray-800">{Math.floor(totalTime / 60)}小时{totalTime % 60}分钟</span>
              </div>
            </div>
          </Card>
        </div>
      )}
      
      {/* 底部占位 */}
      <div className="h-20"></div>
    </div>
  )
}

export default RecordPage