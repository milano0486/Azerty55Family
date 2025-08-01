import { motion } from "framer-motion";

export default function Footer() {
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Community", href: "#community" },
    { label: "Events", href: "#events" },
  ];

  const supportLinks = [
    { label: "Help Center", href: "#" },
    { label: "Community Guidelines", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-700 py-12 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <motion.div 
            className="md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-full border-2 border-purple-500 bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-400 flex items-center justify-center neon-glow overflow-hidden animate-breathing relative">
                <div className="shimmer-effect absolute inset-0 opacity-20 rounded-full" />
                <img 
                  src="@assets/homepage_1754074276088.png" 
                  alt="Azerty Family Logo" 
                  className="w-10 h-10 object-contain relative z-10"
                />
              </div>
              <span className="text-2xl font-bold text-gradient">AZERTY FAMILY</span>
            </div>
            <p className="text-slate-400 max-w-md">
              Building the ultimate gaming community where passion meets excellence. Join us and become part of something extraordinary.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-400">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="hover:text-primary transition-colors text-left"
                    data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-lg mb-4">Support</h4>
            <ul className="space-y-2 text-slate-400">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="hover:text-primary transition-colors"
                    data-testid={`support-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        
        <motion.div 
          className="border-t border-slate-700 mt-8 pt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-slate-400">
            &copy; 2024 Azerty Family. All rights reserved. Built with passion for the gaming community.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
