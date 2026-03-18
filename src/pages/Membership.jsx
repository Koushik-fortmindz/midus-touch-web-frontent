import Pricing from '../components/Pricing';
import Faq from '../components/Faq';

export default function Membership() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section for Membership */}
      <section className="w-full bg-brand-green py-20 px-6 md:px-12 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Choice a Plan That Works for You</h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
           Whether you're a startup looking for your first hire or an enterprise scale recruitment needs, 
           we have a plan tailored for your success.
        </p>
      </section>

      {/* Reusing the Pricing section */}
      <Pricing />

      {/* Some extra info unique to membership page */}
      <section className="w-full max-w-5xl mx-auto px-6 md:px-12 py-20 text-center">
         <h2 className="text-3xl font-bold text-brand-darkText mb-12">Why Choose a Membership?</h2>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Priority Support", desc: "Get help when you need it with our dedicated support team." },
              { title: "Advanced Analytics", desc: "Track your hiring funnel with in-depth data and insights." },
              { title: "Verified Candidates", desc: "Every student profile is rigorously checked for authenticity." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                 <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-4">
                    <span className="font-bold">✓</span>
                 </div>
                 <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                 <p className="text-brand-grayText text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
         </div>
      </section>

      <Faq />
    </div>
  );
}
