import React from 'react'

const SectionHeading = ({ title, subtitle }) => {
  return (
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 mb-4 tracking-tight">
        {title}
      </h2>
      <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
        {subtitle}
      </p>
      <div className="mt-6 flex items-center justify-center gap-2">
        <span className="h-1 w-8 rounded-full bg-indigo-500/40"></span>
        <span className="h-1.5 w-16 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"></span>
        <span className="h-1 w-8 rounded-full bg-purple-500/40"></span>
      </div>
    </div>
  )
}

export default SectionHeading
