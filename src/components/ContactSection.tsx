import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Send, Github, Linkedin, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const ContactSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const socialLinks = [
    { name: 'GitHub', icon: Github, href: 'https://github.com/Sudarshanphn', color: 'hover:text-foreground' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/hema-naga-sudarshan-p-b7a449291/', color: 'hover:text-blue-500' },
    { name: 'Email', icon: Mail, href: 'mailto:sudarshanphn2005@gmail.com', color: 'hover:text-primary' },
  ];

  return (
    <section id="contact" className="py-24 bg-secondary/30 relative overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 pointer-events-none">
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 1.2 }} className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 1.2, delay: 0.2 }} className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl translate-y-1/2" />
      </div>

      <div className="container mx-auto px-6 relative">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <motion.span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4" initial={{ opacity: 0, scale: 0.8 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.1 }}>Get In Touch</motion.span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's <span className="text-gradient">Connect</span></h2>
          <motion.p className="text-muted-foreground max-w-2xl mx-auto" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}>Open for internship opportunities, collaborations, and interesting conversations about AI & tech</motion.p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Let's build something great together</h3>
              <p className="text-muted-foreground leading-relaxed">I'm currently looking for internship opportunities in AI/ML and software development.</p>
            </div>
            <div className="space-y-4">
              {[{ icon: Mail, label: 'Email', value: 'sudarshanphn2005@gmail.com', href: 'mailto:sudarshanphn2005@gmail.com' }, { icon: MapPin, label: 'Location', value: 'Andhra Pradesh, India' }].map((item, i) => (
                <motion.div key={item.label} className="flex items-center gap-4" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + i * 0.1 }} whileHover={{ x: 5 }}>
                  <motion.div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center" whileHover={{ scale: 1.1 }}>
                    <item.icon className="w-5 h-5 text-primary" />
                  </motion.div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    {item.href ? <a href={item.href} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-primary transition-colors">{item.value}</a> : <p className="font-medium">{item.value}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-4">Connect with me</p>
              <div className="flex gap-4">
                {socialLinks.map((social, i) => (
                  <motion.a 
                    key={social.name} 
                    href={social.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }} 
                    animate={isInView ? { opacity: 1, y: 0 } : {}} 
                    transition={{ delay: 0.5 + i * 0.1 }} 
                    whileHover={{ scale: 1.15, y: -3 }} 
                    className={`w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground ${social.color} transition-colors`}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }}>
            {/* The Form now redirects directly to your Gmail using native mailto */}
            <form 
              action="mailto:sudarshanphn2005@gmail.com" 
              method="GET" 
              className="glass-card rounded-2xl p-8"
            >
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
                  {/* Using 'name' attributes for automatic email field population */}
                  <Input name="name" id="name" placeholder="Enter your name" className="rounded-xl bg-background border-border" required />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
                  <Input name="subject" id="subject" placeholder="What is this about?" className="rounded-xl bg-background border-border" required />
                </div>
                <div>
                  <label htmlFor="body" className="block text-sm font-medium mb-2">Message</label>
                  <Textarea name="body" id="body" placeholder="Write your message here..." rows={4} className="rounded-xl bg-background border-border resize-none" required />
                </div>
                <Button type="submit" className="w-full rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground py-6 gap-2 glow-effect transition-all">
                  <Send className="w-4 h-4" /> Open Gmail App
                </Button>
                <p className="text-[10px] text-muted-foreground text-center italic mt-4">
                   Note: Clicking send will open your default email app to complete the message.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;