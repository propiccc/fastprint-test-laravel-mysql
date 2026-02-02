import React from 'react'

const FilterChips = ({ active, onChange }) => {
  const items = ['All', 'Internship', 'Part-time', 'Full-time']
  return (
    <div className="flex flex-wrap gap-3">
      {items.map(i => (
        <button
          key={i}
          onClick={() => onChange(i)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition ${
            active === i ? 'bg-reka-primary text-white' : 'bg-white border border-gray-200'
          }`}
        >
          {i}
        </button>
      ))}
    </div>
  )
}

export default FilterChips
