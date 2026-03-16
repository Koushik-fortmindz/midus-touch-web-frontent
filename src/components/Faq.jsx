import { ChevronDown } from 'lucide-react';

export default function Faq() {
  const faqs = [
    "How does Midas Touch work?",
    "What does the membership cost?",
    "Can I see candidates before committing?",
    "What makes your talent different?",
    "How quickly can I fill a role?"
  ];

  return (
    <section className="w-full max-w-3xl mx-auto px-6 md:px-12 py-24 pb-32">
      <h2 className="text-3xl md:text-[40px] font-bold text-center text-brand-darkText mb-16 tracking-tight">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="border-b border-gray-200 pb-6 cursor-pointer group">
            <div className="flex justify-between items-center transition-colors group-hover:text-brand-goldHover">
              <h3 className="font-bold text-brand-darkText text-sm group-hover:text-brand-goldHover transition-colors">{faq}</h3>
              <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-brand-goldHover transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
