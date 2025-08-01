import { motion } from "framer-motion";
import { Play, Gamepad2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToNext = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { value: "2,500+", label: "Active Members" },
    { value: "50+", label: "Daily Events" },
    { value: "24/7", label: "Server Uptime" },
    { value: "15+", label: "Game Modes" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center hero-gradient">
      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 text-gradient"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Welcome to <br />AZERTY FAMILY
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Join the ultimate gaming community where legends are born, friendships are forged, and epic adventures await every member of our family.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button 
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-8 py-4 text-lg font-semibold animate-glow neon-glow rounded-xl shadow-lg"
              data-testid="button-join-community"
            >
              <Gamepad2 className="mr-2 h-5 w-5" />
              Join Community
            </Button>
            <Button 
              variant="outline"
              className="glass-effect border-2 border-purple-500/50 text-purple-300 hover:bg-purple-500/20 hover:text-white px-8 py-4 text-lg font-semibold rounded-xl backdrop-blur-sm"
              data-testid="button-watch-trailer"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Trailer
            </Button>
          </motion.div>
        </motion.div>
        
        {/* Stats */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center enhanced-glass gradient-border p-6 rounded-xl relative overflow-hidden animate-breathing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
              whileHover={{ scale: 1.08, y: -8 }}
              data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="shimmer-effect absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-slate-200 font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-primary hover:text-blue-400 transition-colors"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        data-testid="button-scroll-indicator"
      >
        <ChevronDown className="h-8 w-8" />
      </motion.button>
    </section>
  );
}
