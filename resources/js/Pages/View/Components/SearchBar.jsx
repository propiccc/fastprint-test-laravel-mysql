import React from 'react'
import { motion } from 'framer-motion'

const SearchBar = ({ value, locationValue, onChangeValue, onChangeLocation }) => {
  return (
    <motion.div
      initial={{ y: 6, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="w-full bg-white rounded-xl shadow-sm border border-gray-100 p-4"
    >
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex items-center flex-1 bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
          <svg className="w-5 h-5 text-gray-400 mr-3" viewBox="0 0 24 24" fill="none">
            <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <input
            value={value}
            onChange={(e) => onChangeValue(e.target.value)}
            className="bg-transparent outline-none w-full text-sm"
            placeholder="Search by job, keyword or company"
          />
        </div>
      </div>
    </motion.div>
  )
}

export default SearchBar
