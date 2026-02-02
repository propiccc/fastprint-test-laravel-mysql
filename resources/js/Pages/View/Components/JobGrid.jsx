import React from 'react'
import JobCard from './JobCard'

const JobGrid = ({ jobs, view, onView }) => {
  if (!jobs || jobs.length === 0) {
    return <div className="text-center text-gray-500 py-12">No jobs match your filters.</div>
  }

  if (view === 'list') {
    return (
      <div className="space-y-4">
        {jobs.map(job => (
          <div key={job.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="flex gap-4 items-center">
              <img src={job.image} alt={job.title} className="w-28 h-20 object-cover rounded-md" />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-sm text-gray-500">{job.company}</div>
                    <div className="text-lg font-semibold">{job.title}</div>
                    <div className="text-sm text-gray-500">{job.location.join(' - ')} {job.extraLocations > 0 ? `+${job.extraLocations}` : ''}</div>
                  </div>
                  <div>
                    <button onClick={() => onView(job)} className="px-3 py-2 bg-reka-primary text-white rounded">View</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  // grid view
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {jobs.map(job => (
        <JobCard key={job.uuid} job={job} onView={() => onView(job)} />
      ))}
    </div>
  )
}

export default JobGrid
