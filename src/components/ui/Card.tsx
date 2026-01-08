import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  hover?: boolean
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick, hover = true }) => {
  const baseClasses = 'bg-white rounded-xl shadow-lg p-6 transition-all duration-300'
  const hoverClasses = hover ? 'hover:shadow-xl hover:scale-105 cursor-pointer' : ''
  const classes = `${baseClasses} ${hoverClasses} ${className}`
  
  return (
    <div className={classes} onClick={onClick}>
      {children}
    </div>
  )
}

export default Card