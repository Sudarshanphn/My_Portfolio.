import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Brain, 
  Target, 
  Clock, 
  Users, 
  Lightbulb, 
  TrendingUp,
  Puzzle,
  MessageSquare
} from 'lucide-react';

const competencies = [
  {
    title: 'Data Science & Analytics',
    icon: Brain,
    description: 'Strong foundation in statistical analysis, data pipelines, ETL workflows, and data storytelling',
    gradient: 'from-violet-500 to-purple-600',
    bgGlow: 'bg-violet-500/20',
  },
  {
    title: 'Problem Solving',
    icon: Puzzle,
    description: 'Analytical approach to breaking down complex problems and implementing efficient solutions',
    gradient: 'from-blue-500 to-cyan-500',
    bgGlow: 'bg-blue-500/20',
  },
  {
    title: 'Time Management',
    icon: Clock,
    description: 'Efficient prioritization and deadline management across multiple projects and responsibilities',
    gradient: 'from-emerald-500 to-teal-500',
    bgGlow: 'bg-emerald-500/20',
  },
  {
    title: 'Continuous Learning',
    icon: TrendingUp,
    description: 'Passionate about staying updated with latest AI/ML trends and continuously improving skills',
    gradient: 'from-orange-500 to-amber-500',
    bgGlow: 'bg-orange-500/20',
  },
  {
    title: 'Critical Thinking',
    icon: Lightbulb,
    description: 'Ability to evaluate data, identify patterns, and make informed decisions based on evidence',
    gradient: 'from-pink-500 to-rose-500',
    bgGlow: 'bg-pink-500/20',
  },
  {
    title: 'Team Collaboration',
    icon: Users,
    description: 'Experience working in collaborative environments on university projects and internships',
    gradient: 'from-indigo-500 to-blue-600',
    bgGlow: 'bg-indigo-500/20',
  },
  {
    title: 'Attention to Detail',
    icon: Target,
    description: 'Meticulous approach to data cleaning, model evaluation, and code quality',
    gradient: 'from-red-500 to-orange-500',
    bgGlow: 'bg-red-500/20',
  },
  {
    title: 'Communication',
    icon: MessageSquare,
    description: 'Ability to explain technical concepts clearly and present findings effectively',
    gradient: 'from-cyan-500 to-blue-500',
    bgGlow: 'bg-cyan-500/20',
  },
];

const CoreCompetenciesSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" as const }
    },
  };

  return (
    <section id="competencies" className="py-24 bg-secondary/30 relative overflow-hidden" ref={sectionRef}>
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 0.5, scale: 1 } : {}}
          transition={{ duration: 1.5 }}
          className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 0.3, scale: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Soft Skills & Strengths
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Core <span className="text-gradient">Competencies</span>
          </h2>
          <motion.p 
            className="text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Beyond technical skills, these core competencies drive my approach to solving real-world problems
          </motion.p>
        </motion.div>

        {/* Competencies Grid */}
        <motion.div 
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {competencies.map((competency, index) => {
            const IconComponent = competency.icon;
            return (
              <motion.div
                key={competency.title}
                variants={itemVariants}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  transition: { duration: 0.3 } 
                }}
                className="group relative"
              >
                {/* Card */}
                <div className="glass-card rounded-2xl p-6 h-full relative overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-300">
                  {/* Glow effect on hover */}
                  <motion.div 
                    className={`absolute inset-0 ${competency.bgGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl`}
                  />
                  
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon with gradient background */}
                    <motion.div 
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${competency.gradient} flex items-center justify-center mb-5 shadow-lg`}
                      whileHover={{ 
                        scale: 1.1, 
                        rotate: 5,
                        transition: { duration: 0.3 }
                      }}
                    >
                      <IconComponent className="w-7 h-7 text-white" />
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-lg font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                      {competency.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {competency.description}
                    </p>
                  </div>

                  {/* Decorative corner accent */}
                  <motion.div 
                    className={`absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-br ${competency.gradient} opacity-10 rounded-full blur-xl group-hover:opacity-30 transition-opacity duration-500`}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Resume Download CTA */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
         <motion.a
        href="/resume/Sudarshan_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        download="Sudarshan_Resume.pdf"
        className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.98 }}
>
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
  Download Resume
</motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default CoreCompetenciesSection;
