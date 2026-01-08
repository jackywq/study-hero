import React from 'react'

interface ProgressBarProps {
  current: number
  total: number
  className?: string
  showText?: boolean
  color?: 'primary' | 'secondary' | 'success' | 'warning'
}

const ProgressBar: React.FC<ProgressBarProps> = ({ 
  current, 
  total, 
  className = '', 
  showText = true,
  color = 'primary'
}) => {
  const percentage = Math.min((current / total) * 100, 100)
  
  const colorClasses = {
    primary: 'bg-primary-500',
    secondary: 'bg-secondary-500',
    success: 'bg-green-500',
    warning: 'bg-yellow-500'
  }
  
  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-2">
        {showText && (
          <span className="text-sm font-medium text-white">
            进度: {current}/{total}
          </span>
        )}
        {showText && (
          <span className="text-sm font-medium text-white">
            {Math.round(percentage)}%
          </span>
        )}
      </div>
      <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
        <div 
          className={`${colorClasses[color]} h-2 rounded-full transition-all duration-300 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar