import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import Button from "../components/ui/Button";

const Contact = () => {
  return (
    <div className="pt-32 pb-20 relative min-h-screen">
       {/* Background */}
       <div className="absolute inset-0 pointer-events-none -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] -translate-x-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
        >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Let's Build Something Great</h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                Have a project in mind? We'd love to hear from you. Fill out the form below or reach out directly.
            </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Info */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-8"
            >
                <div className="glass-card p-8 rounded-2xl">
                    <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-medium">Email Us</p>
                                <a href="mailto:tiwarisachin8482@gmail.com" className="text-lg font-semibold hover:text-primary transition-colors">tiwarisachin8482@gmail.com</a>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <Phone className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-medium">Call Us</p>
                                <a href="tel:+15551234567" className="text-lg font-semibold hover:text-primary transition-colors">+1 (555) 123-4567</a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-medium">Visit Us</p>
                                <p className="text-lg font-semibold">123 Tech Boulevard, <br/>San Francisco, CA 94105</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQ or Micro Copy */}
                <div className="glass p-8 rounded-2xl border border-white/5">
                    <h4 className="font-bold mb-2">Typically Responds within 24 Hours</h4>
                    <p className="text-sm text-gray-400">Our team is distributed across time zones to ensure global coverage. We value your time.</p>
                </div>
            </motion.div>

            {/* Form */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-card p-8 md:p-10 rounded-2xl"
            >
                <form className="space-y-6" onSubmit={(e) => {
                    e.preventDefault();
                    const name = e.target.name.value;
                    const email = e.target.email.value;
                    const subject = e.target.subject.value;
                    const message = e.target.message.value;
                    
                    const mailtoLink = `mailto:tiwarisachin8482@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
                    window.location.href = mailtoLink;
                }}>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-gray-300">Full Name</label>
                            <input 
                                type="text" 
                                id="name"
                                required
                                className="w-full px-4 py-3 rounded-lg bg-surface/50 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-300">Email Address</label>
                            <input 
                                type="email" 
                                id="email"
                                required
                                className="w-full px-4 py-3 rounded-lg bg-surface/50 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
                                placeholder="john@company.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="subject" className="text-sm font-medium text-gray-300">Subject</label>
                         <select id="subject" className="w-full px-4 py-3 rounded-lg bg-surface/50 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-gray-400">
                            <option>General Inquiry</option>
                            <option>Project Proposal</option>
                            <option>Career</option>
                            <option>Other</option>
                         </select>
                    </div>

                     <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                        <textarea 
                            id="message" 
                            required
                            rows="4"
                            className="w-full px-4 py-3 rounded-lg bg-surface/50 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
                            placeholder="Tell us about your project..."
                        ></textarea>
                    </div>

                    <Button variant="primary" className="w-full py-4" icon={Send}>
                        Send Message
                    </Button>
                </form>
            </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
