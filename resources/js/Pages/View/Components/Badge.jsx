import React from 'react'

const Badge = ({ type }) => {
  const styleMap = {
    // Job Types
    Internship: 'bg-reka-primary-soft text-reka-neutral-black',
    'Part-time': 'bg-reka-yellow-light text-reka-neutral-black',
    'Full-time': 'bg-reka-primary text-white',

    // Booking Status
    Paid: 'bg-green-100 text-green-700',
    Pending: 'bg-yellow-100 text-yellow-700',
    Failed: 'bg-red-100 text-red-700',
    Canceled: 'bg-gray-200 text-gray-700',
  }

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${styleMap[type] || 'bg-gray-100 text-gray-800'}`}>
      {type}
    </span>
  )
}

export default Badge
