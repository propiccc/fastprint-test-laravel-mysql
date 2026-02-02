import React from 'react'

const alertVariants = {
  default: 'bg-reka-primary',
  destructive: 'alert-error',
  success: 'alert-success',
  warning: 'alert-warning',
}

const Alert = ({
  className = '',
  variant = 'default',
  ...props
}) => {
  const variantClass = alertVariants[variant] || alertVariants.default

  return (
    <div
      className={`alert ${variantClass} ${className}`}
      {...props}
    />
  )
}

const AlertTitle = ({ className = '', ...props }) => {
  return (
    <div
      className={`font-bold ${className}`}
      {...props}
    />
  )
}

const AlertDescription = ({ className = '', ...props }) => {
  return (
    <div
      className={`text-sm ${className}`}
      {...props}
    />
  )
}

export default Alert
export { Alert, AlertTitle, AlertDescription }
