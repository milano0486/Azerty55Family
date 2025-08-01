import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Trophy, Users, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function EventsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const events = [
    {
      type: "Tournament",
      title: "Winter Championship",
      description: "Join our biggest tournament of the year with massive prizes and glory.",
      date: "Jan 15",
      prize: "$10,000",
      icon: Trophy,
      gradient: "from-primary/20 to-primary/5",
      borderColor: "border-primary/30",
      textColor: "text-primary",
      bgColor: "bg-primary/20",
    },
    {
      type: "Community",
      title: "Game Night Friday",
      description: "Casual gaming session with the community. All skill levels welcome!",
      date: "Jan 20",
      prize: "Free Entry",
      icon: Users,
      gradient: "from-cyan-400/20 to-cyan-400/5",
      borderColor: "border-cyan-400/30",
      textColor: "text-cyan-400",
      bgColor: "bg-cyan-400/20",
    },
    {
      type: "Workshop",
      title: "Pro Player Masterclass",
      description: "Learn from professional players and improve your gameplay strategies.",
      date: "Jan 25",
      prize: "Limited Spots",
      icon: BookOpen,
      gradient: "from-primary/20 to-primary/5",
      borderColor: "border-primary/30",
      textColor: "text-primary",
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="events" className="py-20 relative z-10" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Upcoming Events</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Don't miss out on exciting tournaments, community gatherings, and special gaming events happening in our community.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              variants={itemVariants}
              data-testid={`event-card-${event.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <Card className={`card-hover enhanced-glass gradient-border h-full backdrop-blur-xl relative overflow-hidden group`}>
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/15 via-pink-500/10 to-cyan-400/15" />
                <div className="shimmer-effect absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-700" />
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <Badge className={`${event.bgColor} ${event.textColor} border-0 enhanced-glass px-3 py-1 animate-breathing`}>
                      {event.type}
                    </Badge>
                    <span className="text-slate-200 text-sm font-medium enhanced-glass px-3 py-2 rounded-lg">{event.date}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 text-gradient">{event.title}</h3>
                  <p className="text-slate-100 mb-4 leading-relaxed">{event.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className={`${event.textColor} font-semibold text-lg`}>
                      {event.type === "Tournament" ? "Prize Pool: " : ""}{event.prize}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`${event.textColor} hover:bg-transparent p-2 hover:scale-125 transition-all duration-300 neon-glow rounded-full`}
                      data-testid={`button-view-event-${event.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <ArrowRight className="h-5 w-5" />
                    </Button>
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
