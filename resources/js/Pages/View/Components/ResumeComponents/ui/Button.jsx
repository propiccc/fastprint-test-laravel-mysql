import React from 'react'

const buttonVariants = {
  default: 'btn-primary',
  destructive: 'btn-error',
  outline: 'btn-outline',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
  link: 'btn-link'
}

const sizeVariants = {
  default: 'btn-md',
  sm: 'btn-sm',
  lg: 'btn-lg',
  icon: 'btn-circle'
}

const Button = ({
  className = '',
  variant = 'default',
  size = 'default',
  type = 'button',
  ...props
}) => {
  const variantClass = buttonVariants[variant] || buttonVariants.default
  const sizeClass = sizeVariants[size] || sizeVariants.default

  return (
    <button
      type={type}
      className={`btn ${variantClass} ${sizeClass} ${className}`}
      {...props}
    />
  )
}

export default Button
