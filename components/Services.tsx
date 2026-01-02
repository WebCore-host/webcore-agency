
import React from 'react';
import { Layout, Code, Zap, Search, Palette, BarChart3 } from 'lucide-react';

const services = [
  {
    title: 'Website Design',
    description: 'Bespoke UI/UX design focused on user journey mapping and clean, modern aesthetics.',
    icon: <Layout className="h-8 w-8 text-blue-600" />,
  },
  {
    title: 'Website Development',
    description: 'High-performance, responsive websites built with modern frameworks for speed and reliability.',
    icon: <Code className="h-8 w-8 text-blue-600" />,
  },
  {
    title: 'Automation Integrations',
    description: 'Streamline your business operations by connecting your website with your favorite tools.',
    icon: <Zap className="h-8 w-8 text-blue-600" />,
  },
  {
    title: 'SEO Strategy',
    description: 'Increase visibility with technical SEO setup and content strategy tailored to your industry.',
    icon: <Search className="h-8 w-8 text-blue-600" />,
  },
  {
    title: 'Branding & Identity',
    description: 'Establish a strong presence with cohesive visual identities and brand guidelines.',
    icon: <Palette className="h-8 w-8 text-blue-600" />,
  },
  {
    title: 'Conversion Audit',
    description: 'Data-driven analysis of your existing site to identify bottlenecks and boost sales.',
    icon: <BarChart3 className="h-8 w-8 text-blue-600" />,
  },
];

const Services: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-blue-600 font-bold uppercase tracking-wider mb-2">Capabilities</h2>
        <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Our specialized services</h3>
        <p className="max-w-2xl mx-auto text-slate-600 text-lg">
          We combine technical excellence with creative thinking to deliver results that matter.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
          >
            <div className="mb-6 inline-block p-4 rounded-xl bg-blue-50 group-hover:bg-blue-600 transition-colors">
              <div className="group-hover:text-white transition-colors">
                {service.icon}
              </div>
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
            <p className="text-slate-600 leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
