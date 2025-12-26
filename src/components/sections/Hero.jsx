import { motion } from "framer-motion";
import Button from "../ui/Button";
import { ArrowRight, Code, Zap } from "lucide-react";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm text-gray-300 font-medium">Accepting New Projects</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            Standard For <br />
            <span className="bg-clip-text text-transparent bg-gradient-primary">
              Digital Impact.
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            VerdictSoft crafts bespoke web and mobile solutions for forward-thinking enterprises. We blend deep technical expertise with premium design.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <Button variant="primary" icon={ArrowRight} onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}>
              Start a Project
            </Button>
            <Button variant="secondary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View Our Work
            </Button>
          </motion.div>
          
          {/* Trust Metrics */}
          <motion.div variants={itemVariants} className="mt-16 flex items-center justify-center lg:justify-start gap-8 border-t border-white/5 pt-8">
             <div>
                <h4 className="text-2xl font-bold text-white">50+</h4>
                <p className="text-sm text-gray-500">Projects Delivered</p>
             </div>
             <div>
                <h4 className="text-2xl font-bold text-white">98%</h4>
                <p className="text-sm text-gray-500">Client Retention</p>
             </div>
          </motion.div>
        </motion.div>

        {/* Visual Element (Abstract 3D-like composition) */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden lg:block relative"
        >
             <div className="relative z-10 glass-card p-1 rounded-2xl rotate-3 shadow-2xl shadow-primary/20">
                <div className="bg-surface rounded-xl overflow-hidden aspect-[4/3] border border-white/5 relative group">
                    {/* Placeholder for a dashboard or app screenshot */}
                    <div className="absolute inset-0 bg-gradient-to-br from-surface to-neutral-900" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Code className="w-24 h-24 text-white/5 group-hover:text-primary/20 transition-colors duration-500" />
                    </div>
                    {/* Decorative UI Lines */}
                    <div className="absolute top-10 left-10 right-10 h-2 bg-white/5 rounded-full" />
                    <div className="absolute top-16 left-10 w-2/3 h-2 bg-white/5 rounded-full" />
                    
                     <div className="absolute bottom-10 right-10 w-20 h-20 bg-gradient-primary rounded-full blur-[40px] opacity-20 group-hover:opacity-40 transition-opacity" />
                </div>
             </div>
             
             {/* Floating Elements */}
             <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 glass-card p-4 rounded-xl z-20"
             >
                <Zap className="w-8 h-8 text-yellow-400" />
             </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
