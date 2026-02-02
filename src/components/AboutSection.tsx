import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, MapPin, Mail, Phone, Download, Calendar, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AboutSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const quickFacts = [
    { icon: GraduationCap, label: 'Education', value: 'B.Tech Computer Science Engineering', subValue: 'SRM University, Andhra Pradesh', extra: '2023 – 2027 • CGPA: 7.5 / 10.0', color: 'bg-blue-500/10 text-blue-500' },
    { icon: MapPin, label: 'Location', value: 'SRM University AP', subValue: 'Andhra Pradesh, India', color: 'bg-green-500/10 text-green-500' },
    { icon: Mail, label: 'Email', value: 'sudarshanphn2005@gmail.com', color: 'bg-purple-500/10 text-purple-500', isLink: true, href: 'mailto:sudarshanphn2005@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+91 8500026266', color: 'bg-orange-500/10 text-orange-500', isLink: true, href: 'tel:+918500026266' },
  ];

  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 pointer-events-none">
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 1.2 }} className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 1.2, delay: 0.2 }} className="absolute bottom-0 left-1/4 w-80 h-80 bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <motion.div initial={{ width: 0 }} animate={isInView ? { width: 80 } : {}} transition={{ duration: 0.8, delay: 0.4 }} className="h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="glass-card rounded-3xl p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <motion.div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center" whileHover={{ scale: 1.1 }}>
                <Award className="w-6 h-6 text-primary" />
              </motion.div>
              <h3 className="text-2xl md:text-3xl font-bold">Who I Am</h3>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}>
                I am a motivated <span className="text-foreground font-medium">Computer Science Engineering</span> student specializing in <span className="text-primary font-medium">Artificial Intelligence and Machine Learning</span> at SRM University, Andhra Pradesh.
              </motion.p>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 }}>
                My technical journey includes working on real-world machine learning models, data pipelines, and full-stack web applications.
              </motion.p>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 }}>
                Alongside academics, I have gained practical exposure through an internship in <span className="text-foreground font-medium">Pentaho Data Integration</span>, where I worked on ETL processes, SQL-based data handling, feature engineering, and model evaluation.
              </motion.p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }} className="glass-card rounded-3xl p-8 md:p-10">
            <div className="flex items-center gap-3 mb-8">
              <motion.div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center" whileHover={{ scale: 1.1 }}>
                <Calendar className="w-6 h-6 text-primary" />
              </motion.div>
              <h3 className="text-2xl md:text-3xl font-bold">Quick Facts</h3>
            </div>
            <div className="space-y-5">
              {quickFacts.map((fact, index) => (
                <motion.div key={fact.label} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 + index * 0.1 }} className="flex items-start gap-4 group" whileHover={{ x: 5 }}>
                  <motion.div className={`w-12 h-12 rounded-2xl ${fact.color} flex items-center justify-center flex-shrink-0`} whileHover={{ scale: 1.15 }}>
                    <fact.icon className="w-5 h-5" />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{fact.label}</span>
                    {fact.isLink ? (
                      <a href={fact.href} className="block text-foreground font-medium hover:text-primary transition-colors truncate">{fact.value}</a>
                    ) : (
                      <>
                        <p className="text-foreground font-medium">{fact.value}</p>
                        {fact.subValue && <p className="text-sm text-muted-foreground">{fact.subValue}</p>}
                        {fact.extra && <p className="text-xs text-muted-foreground/80 mt-1">{fact.extra}</p>}
                      </>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.8 }} className="mt-8 pt-6 border-t border-border">
              <a href="/resume/Sudarshan_Resume.pdf" target="_blank" rel="noopener noreferrer" download="Sudarshan_Resume.pdf">
                <Button size="lg" className="w-full rounded-2xl gap-3 bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-base font-semibold glow-effect hover:glow-effect-strong transition-all">
                  <Download className="w-5 h-5" />
                  Download Resume (PDF)
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
