import React from 'react'

const Select = ({ className = '', ...props }) => {
  return (
    <select
      className={`select select-bordered w-full mt-1 ${className}`}
      {...props}
    />
  )
}

export default Select
