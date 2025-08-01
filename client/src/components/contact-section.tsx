import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, MessageSquare, Tv, Twitter, Youtube, Instagram, Monitor } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const contactMethods = [
    {
      icon: MessageSquare,
      title: "Discord Server",
      description: "Join our active community",
      color: "text-primary",
      bgColor: "bg-primary/20",
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "support@azertyfamily.com",
      color: "text-cyan-400",
      bgColor: "bg-cyan-400/20",
    },
    {
      icon: Tv,
      title: "Live Streams",
      description: "Watch us live on Twitch",
      color: "text-primary",
      bgColor: "bg-primary/20",
    },
  ];

  const socialLinks = [
    { icon: Twitter, href: "#", color: "text-primary" },
    { icon: Youtube, href: "#", color: "text-primary" },
    { icon: Instagram, href: "#", color: "text-primary" },
    { icon: Monitor, href: "#", color: "text-primary" },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields before submitting.",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Message Sent!",
      description: "Thank you for your interest. We'll get back to you soon!",
    });
    
    setFormData({ name: "", email: "", message: "" });
  };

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="contact" className="py-20 bg-slate-800/30 relative z-10" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Join the Family</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Ready to become part of something bigger? Connect with us and start your journey with Azerty Family today.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid lg:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
            <div className="space-y-6 mb-8">
              {contactMethods.map((method, index) => (
                <motion.div
                  key={method.title}
                  className="flex items-center space-x-4"
                  variants={itemVariants}
                  data-testid={`contact-method-${method.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className={`w-12 h-12 ${method.bgColor} rounded-lg flex items-center justify-center`}>
                    <method.icon className={`${method.color} h-6 w-6`} />
                  </div>
                  <div>
                    <div className="font-semibold">{method.title}</div>
                    <div className="text-slate-400">{method.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.div variants={itemVariants}>
              <div className="text-lg font-semibold mb-4">Follow Us</div>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary/30 transition-colors ${social.color}`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    data-testid={`social-link-${index}`}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <Card className="enhanced-glass gradient-border backdrop-blur-xl relative overflow-hidden">
              <div className="shimmer-effect absolute inset-0 opacity-10" />
              <CardContent className="p-8 relative z-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-sm font-semibold mb-2 block text-slate-100">
                      Your Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      className="enhanced-glass border-purple-500/40 focus:border-purple-300 text-white placeholder:text-slate-300 rounded-lg transition-all duration-300 focus:neon-glow"
                      data-testid="input-name"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-sm font-semibold mb-2 block text-slate-100">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                      className="enhanced-glass border-purple-500/40 focus:border-purple-300 text-white placeholder:text-slate-300 rounded-lg transition-all duration-300 focus:neon-glow"
                      data-testid="input-email"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="message" className="text-sm font-semibold mb-2 block text-slate-100">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about yourself and why you want to join"
                      className="enhanced-glass border-purple-500/40 focus:border-purple-300 resize-none text-white placeholder:text-slate-300 rounded-lg transition-all duration-300 focus:neon-glow"
                      data-testid="textarea-message"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-3 rounded-lg animate-glow relative overflow-hidden enhanced-glass border border-purple-500/30"
                    data-testid="button-send-message"
                  >
                    <div className="shimmer-effect absolute inset-0 opacity-0 hover:opacity-60 transition-opacity duration-300" />
                    <span className="relative z-10">Send Message</span>
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
