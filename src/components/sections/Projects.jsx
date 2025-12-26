import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "FinTech Dashboard",
    category: "Web Application",
    description: "Real-time analytics platform for a leading financial institution, featuring data visualization and secure transaction handling.",
    color: "from-blue-600 to-cyan-500",
  },
  {
    title: "HealthCore App",
    category: "Mobile Development",
    description: "Cross-platform mobile application connecting patients with healthcare providers, with telemedicine capabilities.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    title: "E-Commerce Scale",
    category: "Backend Architecture",
    description: "High-performance microservices architecture able to handle 50k+ concurrent users for a global retail brand.",
    color: "from-orange-500 to-red-500",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16 md:text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Selected Work</h2>
          <p className="text-gray-400 text-lg">
            A showcase of our recent partnerships and the impact we've delivered.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="glass-card rounded-2xl overflow-hidden relative z-10 h-full flex flex-col">
                <div className={`h-48 bg-gradient-to-br ${project.color} opacity-20 group-hover:opacity-40 transition-opacity duration-500 flex items-center justify-center`}>
                    <span className="text-white/20 font-bold text-4xl select-none">{project.title[0]}</span>
                </div>
                
                <div className="p-8 flex-1 flex flex-col">
                    <span className="text-xs font-bold tracking-wider text-primary uppercase mb-2">{project.category}</span>
                    <h3 className="text-xl font-bold mb-4">{project.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                        {project.description}
                    </p>
                    
                    <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                        <button className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                            <ExternalLink className="w-4 h-4" /> Live Demo
                        </button>
                        <button className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                            <Github className="w-4 h-4" /> Code
                        </button>
                    </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
