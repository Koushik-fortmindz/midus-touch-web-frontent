import React from 'react'
import SectionHeading from './SectionHeading'

const testimonials = [
  {
    name: 'Sneha Kapoor',
    role: 'Graduated 2025 · Software Engineer at Amazon',
    quote: 'EduConnect completely transformed my career trajectory. The mentors were incredibly supportive, and the hands-on projects prepared me for real-world challenges. I landed my dream job within weeks of graduating!',
    avatar: 'SK',
    color: 'from-indigo-500 to-blue-500',
    rating: 5,
  },
  {
    name: 'Arjun Nair',
    role: 'Current Student · Data Science',
    quote: "The curriculum here is cutting-edge and industry-relevant. I love how every module integrates practical assignments. The peer community is amazing — I've grown so much both technically and personally.",
    avatar: 'AN',
    color: 'from-purple-500 to-pink-500',
    rating: 5,
  },
  {
    name: 'Meera Joshi',
    role: 'Graduated 2024 · ML Researcher at DeepMind',
    quote: 'What sets EduConnect apart is the quality of mentorship. My advisor helped me publish two papers and guided me through a research internship. The network you build here is invaluable.',
    avatar: 'MJ',
    color: 'from-emerald-500 to-teal-500',
    rating: 5,
  },
  {
    name: 'Karan Mehta',
    role: 'Current Student · Cybersecurity',
    quote: 'I came in with zero background in tech, and within a year, I was competing in international CTF competitions. The structured learning path and supportive environment made all the difference.',
    avatar: 'KM',
    color: 'from-amber-500 to-orange-500',
    rating: 4,
  },
  {
    name: 'Divya Rajan',
    role: 'Graduated 2025 · Frontend Developer at Stripe',
    quote: 'The project-based learning approach is phenomenal. Instead of just theory, we built real applications. My portfolio alone — built during the course — got me interviews at top companies.',
    avatar: 'DR',
    color: 'from-rose-500 to-red-500',
    rating: 5,
  },
  {
    name: 'Rohit Das',
    role: 'Current Student · AI & Robotics',
    quote: 'From day one, the energy here is electric. The labs are world-class, the faculty is brilliant, and you are surrounded by people who push you to be your best. Highly recommend it!',
    avatar: 'RD',
    color: 'from-cyan-500 to-blue-500',
    rating: 5,
  },
]

const StarRating = ({ count }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < count ? 'text-amber-400' : 'text-gray-200'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
)

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900"></div>
      <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
        backgroundSize: '32px 32px'
      }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Dark-mode heading override */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mb-4 tracking-tight">
            What Our Students Say
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            Hear directly from our community about how EduConnect has helped them achieve their dreams and unlock their potential.
          </p>
          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="h-1 w-8 rounded-full bg-indigo-400/30"></span>
            <span className="h-1.5 w-16 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400"></span>
            <span className="h-1 w-8 rounded-full bg-purple-400/30"></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={t.name}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:bg-white/10 hover:border-indigo-400/30 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Quote Mark */}
              <div className="absolute top-4 right-5 text-6xl font-serif text-white/5 leading-none select-none group-hover:text-indigo-400/10 transition-colors duration-500">
                "
              </div>

              {/* Stars */}
              <StarRating count={t.rating} />

              {/* Quote */}
              <p className="mt-4 text-gray-300 leading-relaxed text-sm font-light">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3 pt-5 border-t border-white/10">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center shadow-lg`}>
                  <span className="text-white font-bold text-sm">{t.avatar}</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">{t.name}</h4>
                  <p className="text-xs text-gray-400 mt-0.5">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
