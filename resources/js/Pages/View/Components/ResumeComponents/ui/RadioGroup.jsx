import React from 'react'

const RadioGroup = ({ className = '', ...props }) => {
  return (
    <div
      className={`space-y-2 ${className}`}
      role="radiogroup"
      {...props}
    />
  )
}

const RadioGroupItem = ({ className = '', ...props }) => {
  return (
    <input
      type="radio"
      className={`radio ${className}`}
      {...props}
    />
  )
}

export default RadioGroup
export { RadioGroup, RadioGroupItem }
