import React from 'react'

const badgeVariants = {
  default: 'badge-primary',
  secondary: 'badge-secondary',
  destructive: 'badge-error',
  outline: 'badge-outline',
  success: 'badge-success',
  warning: 'badge-warning',
  info: 'badge-info'
}

const Badge = ({
  className = '',
  variant = 'default',
  ...props
}) => {
  const variantClass = badgeVariants[variant] || badgeVariants.default

  return (
    <div
      className={`badge ${variantClass} ${className}`}
      {...props}
    />
  )
}

export default Badge
