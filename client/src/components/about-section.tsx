import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Trophy, Rocket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Users,
      title: "Community First",
      description: "Our community is built on respect, friendship, and shared passion for gaming. Every member matters and contributes to our collective success.",
      color: "text-primary",
      bgColor: "bg-primary/20",
    },
    {
      icon: Trophy,
      title: "Competitive Excellence",
      description: "We strive for excellence in everything we do. From casual gaming sessions to professional tournaments, we always aim for the top.",
      color: "text-cyan-400",
      bgColor: "bg-cyan-400/20",
    },
    {
      icon: Rocket,
      title: "Innovation & Growth",
      description: "We continuously evolve and adapt to new gaming trends, technologies, and opportunities to provide the best experience for our members.",
      color: "text-primary",
      bgColor: "bg-primary/20",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="about" className="py-20 relative z-10" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">About Azerty Family</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            We're more than just a gaming community. We're a family of passionate gamers who believe in creating unforgettable experiences, fostering friendships, and pushing the boundaries of competitive gaming.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              data-testid={`feature-card-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <Card className="card-hover enhanced-glass gradient-border h-full backdrop-blur-xl relative overflow-hidden">
                <CardContent className="p-8 relative z-10">
                  <div className="shimmer-effect absolute inset-0 opacity-0 hover:opacity-30 transition-opacity duration-500" />
                  <div className={`w-20 h-20 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 neon-glow animate-breathing relative z-10`}>
                    <feature.icon className={`${feature.color} h-10 w-10`} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gradient relative z-10">{feature.title}</h3>
                  <p className="text-slate-100 leading-relaxed relative z-10">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
