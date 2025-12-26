import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                 <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
                    More than just code.<br />
                    <span className="text-gray-500">We align technology with business vision.</span>
                 </h2>
                 <p className="text-lg text-gray-400 mb-6 leading-relaxed">
                    At VerdictSoft, we don't just build software; we engineer digital transformations. Our team of expert developers and designers works closely with you to understand your unique challenges.
                 </p>
                 <p className="text-lg text-gray-400 leading-relaxed">
                    From initial discovery to final deployment, we maintain a transparent, agile process that ensures the final product isn't just functional—it's exceptional.
                 </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
            >
                <div className="absolute inset-0 bg-gradient-primary rounded-2xl blur-3xl opacity-20" />
                <div className="glass-card p-1 rounded-2xl relative z-10">
                    <div className="bg-surface rounded-xl overflow-hidden aspect-video relative">
                        {/* Placeholder for About Image/Video */}
                        <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center">
                             <span className="text-gray-600 font-mono text-sm">[Team / Office Image]</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
