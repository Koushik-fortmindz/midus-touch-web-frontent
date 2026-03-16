import React from 'react'
import SectionHeading from './SectionHeading'

const students = [
  {
    name: 'Aarav Sharma',
    course: 'Computer Science',
    year: '3rd Year',
    gpa: '3.92',
    avatar: 'AS',
    color: 'from-blue-500 to-cyan-400',
    achievement: 'Google Summer of Code Participant',
  },
  {
    name: 'Priya Patel',
    course: 'Data Science',
    year: '2nd Year',
    gpa: '3.88',
    avatar: 'PP',
    color: 'from-purple-500 to-pink-400',
    achievement: 'Published 2 Research Papers',
  },
  {
    name: 'Rahul Verma',
    course: 'Artificial Intelligence',
    year: '4th Year',
    gpa: '3.95',
    avatar: 'RV',
    color: 'from-emerald-500 to-teal-400',
    achievement: 'Microsoft Intern 2025',
  },
  {
    name: 'Ananya Gupta',
    course: 'Cybersecurity',
    year: '3rd Year',
    gpa: '3.90',
    avatar: 'AG',
    color: 'from-orange-500 to-amber-400',
    achievement: 'CTF Competition Winner',
  },
  {
    name: 'Vikram Singh',
    course: 'Web Development',
    year: '1st Year',
    gpa: '3.85',
    avatar: 'VS',
    color: 'from-rose-500 to-red-400',
    achievement: 'Built 5+ Open Source Tools',
  },
  {
    name: 'Neha Reddy',
    course: 'Machine Learning',
    year: '2nd Year',
    gpa: '3.91',
    avatar: 'NR',
    color: 'from-indigo-500 to-violet-400',
    achievement: 'Kaggle Expert Rank',
  },
]

const StudentsList = () => {
  return (
    <section id="students" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/50 to-white"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionHeading
          title="Our Brilliant Students"
          subtitle="Meet the talented individuals who are shaping the future through dedication, innovation, and academic excellence."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {students.map((student, index) => (
            <div
              key={student.name}
              className="group relative bg-white rounded-2xl border border-gray-100 p-6 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-500 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Top gradient line */}
              <div className={`absolute top-0 left-6 right-6 h-0.5 rounded-full bg-gradient-to-r ${student.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${student.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                  <span className="text-white font-bold text-lg">{student.avatar}</span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-300">
                    {student.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-0.5">{student.course}</p>
                </div>

                {/* GPA Badge */}
                <div className="flex-shrink-0 px-3 py-1.5 bg-emerald-50 rounded-lg border border-emerald-100">
                  <span className="text-sm font-bold text-emerald-600">{student.gpa}</span>
                </div>
              </div>

              {/* Details */}
              <div className="mt-5 flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-50 rounded-lg text-xs font-medium text-gray-600">
                  <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {student.year}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 rounded-lg text-xs font-medium text-indigo-600">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                  {student.achievement}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StudentsList
