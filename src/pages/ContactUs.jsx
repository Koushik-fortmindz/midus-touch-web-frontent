import { User, Mail, MessageSquare, Phone, ChevronDown, Send } from 'lucide-react';

export default function ContactUs() {
  return (
    <div className="bg-white min-h-screen">
      <section className="w-full max-w-6xl mx-auto px-6 md:px-12 py-20">
        <div className="bg-white border border-brand-gold/30 rounded-[2.5rem] p-8 md:p-16 shadow-[0_10px_40px_rgba(0,0,0,0.02)]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-brand-darkText mb-4 tracking-tight">
              Send Us a Message
            </h1>
            <p className="text-brand-grayText font-medium text-sm">
              Fill out the form below and our support team will get back to you soon.
            </p>
          </div>

          <form className="max-w-5xl mx-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="relative">
                <div className="flex items-center border border-gray-100 rounded-2xl bg-white p-4 focus-within:border-brand-gold/50 transition-colors shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
                  <div className="p-2 bg-gray-50 rounded-lg mr-4">
                    <User className="w-5 h-5 text-brand-darkText" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Name</label>
                    <input 
                      type="text" 
                      placeholder="Enter your name"
                      className="w-full bg-transparent outline-none text-brand-darkText font-medium placeholder-gray-300 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="relative">
                <div className="flex items-center border border-gray-100 rounded-2xl bg-white p-4 focus-within:border-brand-gold/50 transition-colors shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
                  <div className="p-2 bg-gray-50 rounded-lg mr-4">
                    <Mail className="w-5 h-5 text-brand-darkText" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Email</label>
                    <input 
                      type="email" 
                      placeholder="Enter your email"
                      className="w-full bg-transparent outline-none text-brand-darkText font-medium placeholder-gray-300 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Contacting As */}
              <div className="relative">
                <div className="flex items-center border border-gray-100 rounded-2xl bg-white p-4 focus-within:border-brand-gold/50 transition-colors shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
                  <div className="p-2 bg-gray-50 rounded-lg mr-4">
                    <User className="w-5 h-5 text-brand-darkText" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">I'm contacting as a...</label>
                    <div className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm font-medium text-gray-300">Select an option</span>
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Subject */}
              <div className="relative">
                <div className="flex items-center border border-gray-100 rounded-2xl bg-white p-4 focus-within:border-brand-gold/50 transition-colors shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
                  <div className="p-2 bg-gray-50 rounded-lg mr-4">
                    <Send className="w-5 h-5 text-brand-darkText rotate-[-45deg]" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Subject</label>
                    <input 
                      type="text" 
                      placeholder="Write your subject here"
                      className="w-full bg-transparent outline-none text-brand-darkText font-medium placeholder-gray-300 text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Message Area */}
            <div className="relative">
              <div className="flex items-start border border-gray-100 rounded-2xl bg-white p-4 focus-within:border-brand-gold/50 transition-colors shadow-[0_4px_12px_rgba(0,0,0,0.02)] min-h-[160px]">
                <div className="p-2 bg-gray-50 rounded-lg mr-4 mt-1">
                  <MessageSquare className="w-5 h-5 text-brand-darkText" />
                </div>
                <div className="flex-1 h-full">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Message</label>
                  <textarea 
                    placeholder="Type your message here..."
                    className="w-full bg-transparent outline-none text-brand-darkText font-medium placeholder-gray-300 text-sm resize-none h-32"
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button className="bg-brand-gold hover:bg-brand-goldHover text-white px-10 py-3 rounded-lg font-bold transition-all shadow-lg shadow-brand-gold/20 flex items-center gap-2">
                Send Message
              </button>
            </div>
          </form>
        </div>

        {/* Contact Info Footer Part */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-24 max-w-4xl mx-auto">
          {/* Email Info */}
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-brand-gold flex items-center justify-center text-white mb-4 shadow-lg shadow-brand-gold/20">
              <Mail className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">Email</span>
            <a href="mailto:hello@talentconnect.com" className="text-lg md:text-xl font-bold text-brand-darkText hover:text-brand-gold transition-colors">
              hello@talentconnect.com
            </a>
          </div>

          {/* Phone Info */}
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-brand-gold flex items-center justify-center text-white mb-4 shadow-lg shadow-brand-gold/20">
              <Phone className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">Phone</span>
            <a href="tel:+919876543210" className="text-lg md:text-xl font-bold text-brand-darkText hover:text-brand-gold transition-colors">
              +91 98765 43210
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
