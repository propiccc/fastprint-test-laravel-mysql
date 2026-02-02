import React from 'react'
import { Search } from "lucide-react"
import { motion } from 'framer-motion'
import Badge from './Badge'

const JobCard = ({ job, onView }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ translateY: -4, boxShadow: '0 8px 30px rgba(0,0,0,0.08)' }}
      className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col"
    >
      <div className="h-40 w-full overflow-hidden">
        <img src={job.image} alt={job.title} className="w-full h-full object-cover filter blur-[0.3px] brightness-95" />
      </div>

      <div className="p-4 flex-1 flex flex-col gap-3">
        <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
        {job.logo && (
            <img
            src={job.logo}
            alt={job.company}
            className="w-5 h-5 object-contain rounded-sm"
            />
        )}
        <span className="text-sm font-medium text-gray-600">
            {job.company}
        </span>
        </div>
          <div className="text-xs text-gray-500">Deadline : <span className="text-medium">{job.deadline}</span> </div>
        </div>

        <h3 className="text-lg font-semibold">{job.title}</h3>

        <div className="text-sm text-gray-500">{job.address || job.location}</div>

        <div className="flex items-center gap-2 flex-wrap mt-2">
          <Badge type={job.category} />
        </div>

        <div className="mt-auto flex items-center justify-between">
            <button
            onClick={onView}
            className="px-4 py-2 bg-reka-primary text-white rounded-lg flex items-center gap-2"
            >
            <Search size={18} strokeWidth={2} />
            View Details
            </button>
        </div>
      </div>
    </motion.div>
  )
}

export default JobCard
