
import React from 'react';
import { Globe, Twitter, Linkedin, Github, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Globe className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-extrabold tracking-tight text-slate-900">
                WEB<span className="text-blue-600">CORE</span>
              </span>
            </div>
            <p className="text-slate-500 text-lg leading-relaxed max-w-sm">
              Designing and building the next generation of digital experiences for companies that want to make an impact.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-slate-500 hover:text-blue-600 transition-colors">Home</a></li>
              <li><a href="#services" className="text-slate-500 hover:text-blue-600 transition-colors">Services</a></li>
              <li><a href="#portfolio" className="text-slate-500 hover:text-blue-600 transition-colors">Portfolio</a></li>
              <li><a href="#about" className="text-slate-500 hover:text-blue-600 transition-colors">About</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Social</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all"><Github className="h-5 w-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all"><Instagram className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm">
          <p>© 2024 WebCore Development Agency. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-slate-600">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
