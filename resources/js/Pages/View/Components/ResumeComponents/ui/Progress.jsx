import React from 'react'

const Progress = ({ value = 0, className = '', ...props }) => {
  return (
    <progress
      value={value}
      max="100"
      className={`progress ${className}`}
      {...props}
    />
  )
}

export default Progress
