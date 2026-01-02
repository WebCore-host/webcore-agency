
import React from 'react';

const projects = [
  {
    id: 1,
    title: "E-Commerce Reimagined",
    category: "Development",
    image: "https://picsum.photos/seed/shop/800/600"
  },
  {
    id: 2,
    title: "Fintech Dashboard",
    category: "UI/UX Design",
    image: "https://picsum.photos/seed/dash/800/600"
  },
  {
    id: 3,
    title: "Lumina Real Estate",
    category: "Branding",
    image: "https://picsum.photos/seed/home/800/600"
  },
  {
    id: 4,
    title: "EcoTravel Platform",
    category: "Full Stack",
    image: "https://picsum.photos/seed/travel/800/600"
  },
  {
    id: 5,
    title: "Streamline CRM",
    category: "Automation",
    image: "https://picsum.photos/seed/crm/800/600"
  },
  {
    id: 6,
    title: "Pulse Social Media",
    category: "Web App",
    image: "https://picsum.photos/seed/social/800/600"
  }
];

const Portfolio: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
        <div>
          <h2 className="text-blue-600 font-bold uppercase tracking-wider mb-2">Our Portfolio</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900">Recent Projects</h3>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-2 rounded-full border border-slate-200 text-slate-600 font-medium hover:border-blue-600 hover:text-blue-600 transition-all">All Projects</button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="group relative overflow-hidden rounded-2xl bg-slate-100">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
              <span className="text-blue-400 text-sm font-bold uppercase mb-2">{project.category}</span>
              <h4 className="text-white text-2xl font-bold">{project.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
