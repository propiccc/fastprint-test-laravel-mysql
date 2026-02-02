import React from 'react'

const Hero = ({ title }) => {
  return (
    <div className="text-center max-w-3xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-extrabold">{title}</h1>
      <p className="mt-3 text-gray-600">
        Browse curated job opportunities and filter by type. Find the role that fits your career.
      </p>
    </div>
  )
}

export default Hero
