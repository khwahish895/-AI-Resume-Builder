import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, CheckCircle2, Shield, Zap, Layout } from 'lucide-react';

export const LandingPage: React.FC<{ onGetStarted: () => void }> = ({ onGetStarted }) => {
  return (
    <div className="bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-8">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-100/50 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-bold mb-8 border border-blue-100"
          >
            <Sparkles size={16} />
            The Future of Resume Building is Here
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-7xl font-serif font-bold text-gray-900 mb-8 leading-[1.1]"
          >
            Land Your Dream Job with <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">AI Intelligence</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Luminary uses advanced AI to craft professional, ATS-friendly resumes in minutes. Stand out from the crowd with smart suggestions and beautiful templates.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button 
              onClick={onGetStarted}
              className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition shadow-2xl hover:shadow-blue-500/20 flex items-center gap-3 active:scale-95"
            >
              Start Building Now
              <ArrowRight size={22} />
            </button>
            <button className="px-10 py-5 text-gray-600 font-bold text-lg hover:bg-gray-50 rounded-2xl transition border border-gray-200">
              View Templates
            </button>
          </motion.div>
        </div>

        {/* Floating elements/Visual */}
        <motion.div 
           initial={{ opacity: 0, y: 40 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.5, duration: 1 }}
           className="mt-24 max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border-8 border-white bg-gray-100 aspect-[16/9] relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
          <div className="p-8 h-full flex gap-4">
             <div className="w-1/3 bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                <div className="h-4 w-3/4 bg-gray-100 rounded animate-pulse" />
                <div className="h-4 w-1/2 bg-gray-100 rounded animate-pulse" />
                <div className="flex-1 bg-gray-50 rounded-xl" />
             </div>
             <div className="flex-1 bg-white rounded-2xl shadow-xl p-12 flex flex-col items-center">
                <div className="h-8 w-1/3 bg-blue-100 rounded-lg mb-8" />
                <div className="space-y-4 w-full">
                   <div className="h-4 w-full bg-gray-50 rounded" />
                   <div className="h-4 w-[90%] bg-gray-50 rounded" />
                   <div className="h-4 w-[95%] bg-gray-50 rounded" />
                </div>
                <div className="mt-auto h-24 w-full border-t border-gray-100 pt-8 flex gap-8">
                   <div className="w-12 h-12 rounded-full bg-gray-50" />
                   <div className="flex-1 space-y-2">
                     <div className="h-4 w-1/2 bg-gray-50 rounded" />
                     <div className="h-4 w-1/4 bg-gray-50 rounded" />
                   </div>
                </div>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Built for Success</h2>
            <p className="text-gray-500">Everything you need to get hired by top companies.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "AI-Powered Suggestions", desc: "Our AI analyzes your experience and suggests impactful improvements to make your resume shine." },
              { icon: Shield, title: "ATS-Friendly Format", desc: "Every template is engineered to pass Applicant Tracking Systems with flying colors." },
              { icon: Layout, title: "Modern Templates", desc: "Choose from a collection of professionally designed templates that look great on any screen or paper." }
            ].map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                  <f.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-200 px-8">
         <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-2">
              <Sparkles className="text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Luminary</span>
            </div>
            <div className="flex gap-8 text-sm font-medium text-gray-500">
              <a href="#" className="hover:text-blue-600">Privacy Policy</a>
              <a href="#" className="hover:text-blue-600">Terms of Service</a>
              <a href="#" className="hover:text-blue-600">Contact Us</a>
            </div>
            <p className="text-sm text-gray-400">© 2026 Luminary AI. All rights reserved.</p>
         </div>
      </footer>
    </div>
  );
};
