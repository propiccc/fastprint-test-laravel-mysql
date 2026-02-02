import React from 'react'

const IconViewToggle = ({ view, setView }) => {
  return (
    <div className="flex items-center gap-2">
      <button onClick={() => setView('grid')} className={`p-2 rounded ${view === 'grid' ? 'bg-gray-200' : 'bg-white'}`}>
        {/* grid icon */}
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="8" height="8" stroke="currentColor" strokeWidth="1.5"/>
          <rect x="13" y="3" width="8" height="8" stroke="currentColor" strokeWidth="1.5"/>
          <rect x="3" y="13" width="8" height="8" stroke="currentColor" strokeWidth="1.5"/>
          <rect x="13" y="13" width="8" height="8" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      </button>
      <button onClick={() => setView('list')} className={`p-2 rounded ${view === 'list' ? 'bg-gray-200' : 'bg-white'}`}>
        {/* list icon */}
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="5" width="16" height="3" rx="1" stroke="currentColor" strokeWidth="1.5"/>
          <rect x="4" y="10.5" width="16" height="3" rx="1" stroke="currentColor" strokeWidth="1.5"/>
          <rect x="4" y="16" width="16" height="3" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      </button>
    </div>
  )
}

export default IconViewToggle
