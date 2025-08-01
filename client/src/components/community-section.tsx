import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Medal, Calendar, Video, GraduationCap, MessageCircle, Handshake } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function CommunitySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const communityFeatures = [
    {
      icon: Medal,
      title: "Esports Arena",
      description: "Compete in professional tournaments and climb the ranks in your favorite games.",
      badge: "Weekly Tournaments",
      badgeColor: "text-primary",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    },
    {
      icon: Calendar,
      title: "Community Events",
      description: "Join exclusive events, game nights, and special celebrations with the family.",
      badge: "Daily Activities",
      badgeColor: "text-cyan-400",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    },
    {
      icon: Video,
      title: "Creator Support",
      description: "Get support for streaming, content creation, and building your gaming brand.",
      badge: "Content Creator Program",
      badgeColor: "text-primary",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    },
    {
      icon: GraduationCap,
      title: "Training Programs",
      description: "Improve your skills with professional coaching and training sessions.",
      badge: "Skill Development",
      badgeColor: "text-cyan-400",
      image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    },
    {
      icon: MessageCircle,
      title: "Gaming Lounge",
      description: "Relax and socialize in our virtual gaming lounges and chat rooms.",
      badge: "24/7 Social Spaces",
      badgeColor: "text-primary",
      image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    },
    {
      icon: Handshake,
      title: "Team Building",
      description: "Form teams, participate in scrimmages, and build lasting gaming partnerships.",
      badge: "Team Formation",
      badgeColor: "text-cyan-400",
      image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="community" className="py-20 bg-slate-800/30 relative z-10" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Gaming Universe</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Explore diverse gaming experiences, from competitive esports to casual fun, all within our vibrant community ecosystem.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {communityFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              data-testid={`community-card-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <Card className="card-hover enhanced-glass gradient-border overflow-hidden h-full backdrop-blur-xl relative group">
                <div className="relative overflow-hidden">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 via-purple-900/20 to-transparent" />
                  <div className="shimmer-effect absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
                  <div className="absolute top-4 right-4 animate-breathing">
                    <div className="p-2 rounded-full enhanced-glass">
                      <feature.icon className={`${feature.badgeColor} h-6 w-6 drop-shadow-lg`} />
                    </div>
                  </div>
                </div>
                <CardContent className="p-6 relative z-10">
                  <h3 className="text-xl font-bold mb-3 text-gradient">{feature.title}</h3>
                  <p className="text-slate-100 mb-4 leading-relaxed">{feature.description}</p>
                  <div className="flex items-center enhanced-glass px-4 py-3 rounded-xl border border-purple-500/20 relative overflow-hidden">
                    <div className="shimmer-effect absolute inset-0 opacity-20" />
                    <feature.icon className={`${feature.badgeColor} mr-3 h-5 w-5 relative z-10`} />
                    <span className={`${feature.badgeColor} font-semibold text-sm relative z-10`}>
                      {feature.badge}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
