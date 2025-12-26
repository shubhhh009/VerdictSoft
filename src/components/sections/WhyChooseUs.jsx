import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const benefits = [
  "Scalable Architecture",
  "Performance Optimization",
  "SEO Best Practices",
  "Clean Codebase",
  "Responsive Design",
  "Secure Implementation",
  "Timely Delivery",
  "Dedicated Support",
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
           <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-bold mb-8"
            >
                Why Leaders Choose VerdictSoft
           </motion.h2>
           <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-gray-400 text-lg mb-12"
           >
                We don't just write code; we build the foundation for your future growth. Our commitment to quality ensures your product stands the test of time.
           </motion.p>
           
           <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                     <CheckCircle2 className="w-5 h-5 text-primary" />
                     <span className="text-gray-200">{benefit}</span>
                  </motion.div>
              ))}
           </div>
        </div>

        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-1 rounded-2xl bg-gradient-to-br from-white/5 to-transparent"
        >
             <div className="bg-surface rounded-xl p-8 lg:p-12 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                 
                 <h3 className="text-2xl font-bold mb-6 relative z-10">Client Success Story</h3>
                 <p className="text-gray-300 italic mb-8 relative z-10">
                    "VerdictSoft transformed our outdated platform into a modern, high-speed application. Their attention to detail and technical prowess are unmatched."
                 </p>
                 <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 rounded-full bg-gray-700" />
                    <div>
                        <p className="font-bold text-white">Alex Morgan</p>
                        <p className="text-sm text-gray-500">CTO, TechScale Inc.</p>
                    </div>
                 </div>
             </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
