import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "We start by diving deep into your business goals, user needs, and market landscape.",
  },
  {
    number: "02",
    title: "Design",
    description: "We craft intuitive, high-fidelity designs that align with your brand identity.",
  },
  {
    number: "03",
    title: "Development",
    description: "Clean, scalable code tailored to performance and security standards.",
  },
  {
    number: "04",
    title: "Launch & Support",
    description: "Seamless deployment followed by continuous monitoring and updates.",
  },
];

const Process = () => {
  return (
    <section id="process" className="py-24 bg-surface relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-16 text-center"
        >
            How We Work
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
           {/* Connecting Line (Desktop) */}
           <div className="hidden lg:block absolute top-8 left-0 w-full h-0.5 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0" />

           {steps.map((step, index) => (
             <motion.div
               key={index}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: index * 0.1, duration: 0.5 }}
               className="relative pt-12 text-center"
             >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-surface border-4 border-primary z-10" />
                
                <h3 className="text-6xl font-bold text-white/5 absolute top-4 left-1/2 -translate-x-1/2 select-none -z-10">{step.number}</h3>
                <h4 className="text-xl font-bold mb-4 relative z-10">{step.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
