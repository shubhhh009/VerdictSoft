import { motion } from "framer-motion";
import { cn } from "../../lib/utils"; // We need to create lib/utils for cn

const Button = ({ 
  children, 
  variant = "primary", 
  className, 
  icon: Icon,
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden group";
  
  const variants = {
    primary: "bg-primary text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] shadow-[0_0_10px_rgba(99,102,241,0.3)] border border-transparent",
    secondary: "bg-transparent border border-white/20 text-white hover:bg-white/5 hover:border-white/40",
    text: "bg-transparent text-gray-300 hover:text-white px-0 rounded-none"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {Icon && <Icon className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
      </span>
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-gradient-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
    </motion.button>
  );
};

export default Button;
