import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Neon Nexus",
      description: "A cyberpunk-themed e-commerce platform built with Next.js and Three.js.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Aura",
      description: "Wellness tracking application featuring advanced data visualization and calming UI.",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Krypton",
      description: "Decentralized finance dashboard with real-time websocket integrations.",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f4eccd4?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Flow",
      description: "Productivity tool utilizing AI to optimize daily workflows and task management.",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
    }
  ];

  return (
    <section className="bg-[#121212] min-h-screen py-24 px-8 relative z-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 text-white text-center">
          Featured Work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div 
              key={idx}
              className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-6">{project.description}</p>
                <div className="flex gap-4">
                  <button className="flex items-center gap-2 text-sm text-white bg-white/10 px-4 py-2 rounded-full hover:bg-white/20 transition-colors">
                    <ExternalLink size={16} /> Live Demo
                  </button>
                  <button className="flex items-center gap-2 text-sm text-white bg-white/5 px-4 py-2 rounded-full hover:bg-white/10 transition-colors">
                    <Github size={16} /> Source
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
