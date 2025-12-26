import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                        <span className="font-bold text-white text-lg">V</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight">VerdictSoft</span>
                </div>
                <p className="text-gray-400 max-w-sm mb-6">
                    Molding the future of digital experiences with code and creativity.
                </p>
                <div className="flex items-center gap-4">
                    {[Twitter, Github, Linkedin, Facebook].map((Icon, idx) => (
                        <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                            <Icon className="w-5 h-5" />
                        </a>
                    ))}
                </div>
            </div>

            <div>
                <h4 className="font-bold mb-6">Services</h4>
                <ul className="space-y-4 text-gray-400">
                    <li><a href="/services" className="hover:text-primary transition-colors">Web Development</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Mobile Apps</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">UI/UX Design</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Consulting</a></li>
                </ul>
            </div>

            <div>
                <h4 className="font-bold mb-6">Company</h4>
                <ul className="space-y-4 text-gray-400">
                    <li><a href="/about" className="hover:text-primary transition-colors">About Us</a></li>
                    <li><a href="/process" className="hover:text-primary transition-colors">Process</a></li>
                    <li><a href="/careers" className="hover:text-primary transition-colors">Careers</a></li>
                    <li><a href="/contact" className="hover:text-primary transition-colors">Contact</a></li>
                </ul>
            </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} VerdictSoft. All rights reserved.</p>
            <div className="flex items-center gap-8">
                <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
