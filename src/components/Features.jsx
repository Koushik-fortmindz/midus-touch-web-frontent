import { CheckCircle, Users, Award } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <CheckCircle className="w-6 h-6" strokeWidth={2.5} />,
      title: "Transparent, Scalable Pricing",
      description: "Our membership plans are simple, flexible, and built for real hiring needs—no hidden fees, no inflated job post costs, and no surprises. Just clear options that grow with your team."
    },
    {
      icon: <Users className="w-6 h-6" strokeWidth={2.5} />,
      title: "Real People, Real Potential, Real Talent",
      description: "We use AI to identify talent that's ready to contribute right away. The result? Faster hires, smoother onboarding, and real traction for your team. Midas Touch connects you with perfectly matched, professionally trained college candidates."
    },
    {
      icon: <Award className="w-6 h-6" strokeWidth={2.5} />,
      title: "Designed for Long-Term Success",
      description: "Build your dream team by combining intelligent AI automation with human oversight. Our system accelerates hiring while ensuring every candidate is the right fit for your culture and goals."
    }
  ];

  return (
    <section className="w-full bg-brand-beige py-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-[40px] font-bold text-brand-darkText mb-4 tracking-tight leading-tight">
          Exclusive Access to Top College Talent. Leverage World-Class Candidates.
        </h2>
        <p className="text-brand-grayText font-medium text-sm">
          AI-powered precision meets human insight to bring you the best early-career professionals.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
        {features.map((feature, idx) => (
          <div key={idx} className="flex flex-col items-center pt-8 md:pt-0 md:px-8 first:pt-0">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-brand-darkText mb-6">
              {feature.icon}
            </div>
            <h3 className="text-lg font-bold text-brand-darkText mb-4 leading-snug max-w-[200px]">
              {feature.title}
            </h3>
            <p className="text-sm text-brand-grayText leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
