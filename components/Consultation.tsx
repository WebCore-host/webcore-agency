
import React from 'react';

const Consultation: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
        <div className="bg-blue-600 py-12 px-8 md:px-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Book Your Free Strategy Session</h2>
          <p className="text-blue-100 text-lg">
            Tell us about your project and we'll get back to you within 24 hours.
          </p>
        </div>
        
        <form className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-6" name="consultation-form" method="POST" data-netlify="true">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Full Name</label>
            <input 
              type="text" 
              name="name"
              placeholder="John Doe" 
              className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              required 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
            <input 
              type="email" 
              name="email"
              placeholder="john@example.com" 
              className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              required 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Business Name</label>
            <input 
              type="text" 
              name="business-name"
              placeholder="Acme Corp" 
              className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Preferred Date</label>
            <input 
              type="date" 
              name="meeting-date"
              className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              required 
            />
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Project Description</label>
            <textarea 
              name="project-description"
              rows={4} 
              placeholder="What are you looking to build?" 
              className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
              required
            ></textarea>
          </div>
          <div className="md:col-span-2 mt-4">
            <button 
              type="submit" 
              className="w-full bg-blue-600 text-white py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-100"
            >
              Request Meeting
            </button>
            <p className="text-center text-slate-400 text-sm mt-4 italic">
              No obligation. No hidden fees. Just expert advice.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Consultation;
