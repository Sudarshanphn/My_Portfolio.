import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.5 });
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', icon: Github, href: 'https://github.com/Sudarshanphn' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/hema-naga-sudarshan-p-b7a449291/' },
    { name: 'Email', icon: Mail, href: 'mailto:sudarshanphn2005@gmail.com' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const }
    },
  };

  return (
    <footer className="py-12 border-t border-border bg-background" ref={footerRef}>
      <div className="container mx-auto px-6">
        <motion.div 
          className="flex flex-col md:flex-row items-center justify-between gap-6"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {/* Logo & Copyright - Clean Version */}
          <motion.div 
            className="flex flex-col items-center md:items-start gap-2"
            variants={itemVariants}
          >
            <motion.div 
              className="flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div 
                className="w-8 h-8 rounded-full bg-primary flex items-center justify-center"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-primary-foreground font-bold text-sm">H</span>
              </motion.div>
              <span className="font-semibold">Hema Naga Sudarshan</span>
            </motion.div>
            
            <motion.p 
              className="text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
            >
              © {currentYear} • All Rights Reserved
            </motion.p>
          </motion.div>

          {/* Social Links - Updated to open in new tab */}
          <motion.div 
            className="flex items-center gap-4"
            variants={containerVariants}
          >
            {socialLinks.map((social) => {
              const IconComponent = social.icon;
              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"            // Opens in new tab
                  rel="noopener noreferrer"  // Security best practice
                  variants={itemVariants}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  aria-label={social.name}
                >
                  <IconComponent className="w-4 h-4" />
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;