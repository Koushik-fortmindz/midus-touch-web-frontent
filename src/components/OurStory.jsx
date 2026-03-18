export default function OurStory() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-12 py-20 pb-16 mt-8">
      <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-center">
        
        {/* Image Left */}
        <div className="w-full md:w-5/12">
          <div className="w-full h-[400px] rounded-[2rem] overflow-hidden shadow-xl border-4 border-white inline-block shadow-black/10">
            <img 
              src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600&h=800&fit=crop&q=80" 
              alt="Our Story" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Content Right */}
        <div className="w-full md:w-7/12">
          <h2 className="text-3xl md:text-[40px] font-bold text-brand-darkText mb-8 tracking-tight">Our Story</h2>
          
          <div className="space-y-6 text-[13px] md:text-sm text-brand-grayText font-medium leading-relaxed">
            <p>
              It all started with a simple observation — talented students often struggle to find the right opportunities, while employers waste time searching for reliable, entry-level candidates.
            </p>
            <p className="font-semibold text-brand-darkText">
              We envisioned a smarter, more efficient way to connect the two.
            </p>
            <p>
              Our platform was built to empower students to showcase their skills, achievements, and projects in a verified environment — and to enable employers to find, evaluate, and hire the right talent quickly through a single subscription.
            </p>
            <p>
              What began as a small idea has now evolved into a growing network of students, universities, and forward-thinking employers who believe in redefining how early-career hiring works.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
