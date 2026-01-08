import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Trophy, Settings, Bell, Shield, BookOpen, ArrowLeft, Star, Award } from 'lucide-react'
import { useStore } from '@/store/useStore'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

const ProfilePage: React.FC = () => {
  const navigate = useNavigate()
  const { user, learningRecords } = useStore()
  const [activeTab, setActiveTab] = useState<'info' | 'achievements' | 'settings'>('info')
  
  // 模拟用户数据
  const currentUser = user || {
    id: '1',
    nickname: '学习达人',
    avatar: '👨‍🎓',
    level: 5,
    totalScore: 2580,
    createdAt: new Date('2024-01-01')
  }
  
  // 成就数据
  const achievements = [
    { id: '1', name: '初学者', description: '完成第一次学习', icon: '🌟', unlocked: true },
    { id: '2', name: '坚持者', description: '连续学习7天', icon: '🔥', unlocked: true },
    { id: '3', name: '知识探索者', description: '学习10个不同主题', icon: '📚', unlocked: true },
    { id: '4', name: '高分达人', description: '单次得分超过90分', icon: '💯', unlocked: false },
    { id: '5', name: '速度之王', description: '30秒内答对10题', icon: '⚡', unlocked: false },
    { id: '6', name: '学习大师', description: '累计学习100小时', icon: '👑', unlocked: false }
  ]
  
  const settings = [
    { id: '1', name: '消息通知', description: '接收学习提醒和成就通知', icon: Bell, enabled: true },
    { id: '2', name: '隐私设置', description: '管理个人信息可见性', icon: Shield, enabled: true },
    { id: '3', name: '学习提醒', description: '设置每日学习提醒时间', icon: BookOpen, enabled: false }
  ]
  
  const getLevelProgress = () => {
    const currentXP = currentUser.totalScore % 500
    const maxXP = 500
    return (currentXP / maxXP) * 100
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
        <h1 className="text-xl font-bold text-white">个人中心</h1>
      </div>
      
      {/* 用户信息卡片 */}
      <Card className="mb-6 bg-white bg-opacity-90 backdrop-blur-sm">
        <div className="flex items-center mb-4">
          <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-2xl mr-4">
            {currentUser.avatar}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-800">{currentUser.nickname}</h2>
            <div className="flex items-center text-sm text-gray-600 mb-2">
              <Star className="w-4 h-4 text-yellow-500 mr-1" />
              <span>等级 {currentUser.level}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${getLevelProgress()}%` }}
              />
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-xl font-bold text-primary-500">{learningRecords.length}</div>
            <div className="text-sm text-gray-600">学习次数</div>
          </div>
          <div>
            <div className="text-xl font-bold text-secondary-500">{currentUser.totalScore}</div>
            <div className="text-sm text-gray-600">总积分</div>
          </div>
          <div>
            <div className="text-xl font-bold text-green-500">
              {Math.floor(learningRecords.reduce((sum, record) => sum + record.duration, 0) / 60)}
            </div>
            <div className="text-sm text-gray-600">学习时长(小时)</div>
          </div>
        </div>
      </Card>
      
      {/* 标签切换 */}
      <div className="flex mb-6 bg-white bg-opacity-20 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('info')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            activeTab === 'info'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-white text-opacity-80 hover:text-opacity-100'
          }`}
        >
          <User className="w-4 h-4 inline mr-2" />
          个人信息
        </button>
        <button
          onClick={() => setActiveTab('achievements')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            activeTab === 'achievements'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-white text-opacity-80 hover:text-opacity-100'
          }`}
        >
          <Trophy className="w-4 h-4 inline mr-2" />
          成就徽章
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            activeTab === 'settings'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-white text-opacity-80 hover:text-opacity-100'
          }`}
        >
          <Settings className="w-4 h-4 inline mr-2" />
          设置
        </button>
      </div>
      
      {/* 个人信息 */}
      {activeTab === 'info' && (
        <div className="space-y-4">
          <Card className="bg-white bg-opacity-90 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">基本信息</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">用户昵称</span>
                <span className="font-medium text-gray-800">{currentUser.nickname}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">用户等级</span>
                <div className="flex items-center">
                  <Award className="w-4 h-4 text-yellow-500 mr-1" />
                  <span className="font-medium text-gray-800">Lv.{currentUser.level}</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">注册时间</span>
                <span className="font-medium text-gray-800">
                  {currentUser.createdAt.toLocaleDateString()}
                </span>
              </div>
            </div>
          </Card>
          
          <Card className="bg-white bg-opacity-90 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">学习统计</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">完成学习</span>
                <span className="font-medium text-gray-800">{learningRecords.length} 次</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">平均得分</span>
                <span className="font-medium text-gray-800">
                  {learningRecords.length > 0 
                    ? Math.round(learningRecords.reduce((sum, record) => sum + record.score, 0) / learningRecords.length)
                    : 0} 分
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">累计积分</span>
                <span className="font-medium text-primary-500">{currentUser.totalScore} 分</span>
              </div>
            </div>
          </Card>
        </div>
      )}
      
      {/* 成就徽章 */}
      {activeTab === 'achievements' && (
        <Card className="bg-white bg-opacity-90 backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">成就徽章</h3>
          <div className="grid grid-cols-2 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`p-4 rounded-lg border-2 transition-all ${
                  achievement.unlocked
                    ? 'border-primary-200 bg-primary-50'
                    : 'border-gray-200 bg-gray-50 opacity-60'
                }`}
              >
                <div className="text-3xl mb-2 text-center">{achievement.icon}</div>
                <h4 className={`font-semibold text-sm mb-1 text-center ${
                  achievement.unlocked ? 'text-gray-800' : 'text-gray-500'
                }`}>
                  {achievement.name}
                </h4>
                <p className={`text-xs text-center ${
                  achievement.unlocked ? 'text-gray-600' : 'text-gray-400'
                }`}>
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}
      
      {/* 设置 */}
      {activeTab === 'settings' && (
        <Card className="bg-white bg-opacity-90 backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">设置选项</h3>
          <div className="space-y-4">
            {settings.map((setting) => {
              const IconComponent = setting.icon
              return (
                <div key={setting.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <IconComponent className="w-5 h-5 text-gray-600 mr-3" />
                    <div>
                      <div className="font-medium text-gray-800">{setting.name}</div>
                      <div className="text-sm text-gray-600">{setting.description}</div>
                    </div>
                  </div>
                  <button
                    className={`w-12 h-6 rounded-full transition-colors ${
                      setting.enabled ? 'bg-primary-500' : 'bg-gray-300'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
                        setting.enabled ? 'translate-x-6' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
              )
            })}
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <Button variant="outline" className="w-full mb-3">
              清除缓存数据
            </Button>
            <Button variant="outline" className="w-full text-red-500 border-red-500 hover:bg-red-50">
              退出登录
            </Button>
          </div>
        </Card>
      )}
      
      {/* 底部占位 */}
      <div className="h-20"></div>
    </div>
  )
}

export default ProfilePage