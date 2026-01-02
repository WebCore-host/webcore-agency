
import React from 'react';
import { Target, Shield, Users, Rocket } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-blue-500 font-bold uppercase tracking-wider mb-4">About WebCore</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
            We bridge the gap between imagination and execution.
          </h3>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            Founded in 2020, WebCore started with a simple vision: to bring enterprise-level web quality to the small business landscape. We believe every company, regardless of size, deserves a high-performing digital platform.
          </p>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center">
                <Target className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-1">Our Mission</h4>
                <p className="text-slate-400">To empower businesses with technology that simplifies growth and enhances visibility.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-1">Our Process</h4>
                <p className="text-slate-400">Collaborative, iterative, and transparent—we work as an extension of your team.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="pt-8">
              <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 mb-4 h-full">
                <span className="text-5xl font-extrabold text-blue-500 mb-2 block">150+</span>
                <span className="text-slate-300 font-medium">Projects Delivered</span>
              </div>
            </div>
            <div>
              <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 mb-4 h-full">
                <span className="text-5xl font-extrabold text-blue-500 mb-2 block">98%</span>
                <span className="text-slate-300 font-medium">Client Retention</span>
              </div>
            </div>
          </div>
          <div className="mt-4 bg-blue-600 p-10 rounded-2xl flex items-center justify-between">
            <div className="text-white">
              <h4 className="text-2xl font-bold">Ready to grow?</h4>
              <p className="text-blue-100">Let's build something great together.</p>
            </div>
            <Rocket className="h-12 w-12 text-blue-200 opacity-50" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
