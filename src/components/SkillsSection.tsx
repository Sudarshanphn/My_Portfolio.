import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Globe, Database, Wrench } from 'lucide-react';
import { scrollRevealVariants } from '@/hooks/useScrollReveal';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code,
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-600 dark:text-blue-400',
    skills: [
      { name: 'Python', level: 'Proficient' },
      { name: 'C++', level: 'Proficient' },
      { name: 'C', level: 'Familiar' },
      { name: 'JavaScript', level: 'Proficient' },
    ],
  },
  {
    title: 'Frontend',
    icon: Globe,
    iconBg: 'bg-cyan-100 dark:bg-cyan-900/30',
    iconColor: 'text-cyan-600 dark:text-cyan-400',
    skills: [
      { name: 'HTML', level: 'Proficient' },
      { name: 'CSS', level: 'Proficient' },
      { name: 'React', level: 'Proficient' },
      { name: 'PHP', level: 'Familiar' },
    ],
  },
  {
    title: 'ML & Data Science',
    icon: Database,
    iconBg: 'bg-purple-100 dark:bg-purple-900/30',
    iconColor: 'text-purple-600 dark:text-purple-400',
    skills: [
      { name: 'Scikit-Learn', level: 'Proficient' },
      { name: 'TensorFlow/Keras', level: 'Familiar' },
      { name: 'Pandas & NumPy', level: 'Proficient' },
      { name: 'Matplotlib', level: 'Proficient' },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    iconBg: 'bg-violet-100 dark:bg-violet-900/30',
    iconColor: 'text-violet-600 dark:text-violet-400',
    skills: [
      { name: 'Git & GitHub', level: 'Proficient' },
      { name: 'MySQL', level: 'Proficient' },
      { name: 'VS Code', level: 'Proficient' },
      { name: 'Jupyter/Colab', level: 'Proficient' },
    ],
  },
];

const SkillsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const }
    },
  };

  const skillItemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.3, ease: "easeOut" as const }
    },
  };

  return (
    <section id="skills" className="py-24 relative" ref={sectionRef}>
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={scrollRevealVariants.fadeUp}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Technical Skills
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Expertise</span>
          </h2>
          <motion.p 
            className="text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            A comprehensive toolkit for building intelligent systems and modern applications
          </motion.p>
        </motion.div>

        {/* Skills Grid - 4 columns like reference */}
        <motion.div 
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {skillCategories.map((category, categoryIndex) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="glass-card rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
              >
                {/* Icon */}
                <motion.div 
                  className={`w-14 h-14 rounded-xl ${category.iconBg} flex items-center justify-center mb-5`}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.4, delay: categoryIndex * 0.1 + 0.2 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <IconComponent className={`w-7 h-7 ${category.iconColor}`} />
                </motion.div>

                {/* Title */}
                <motion.h3 
                  className="text-lg font-bold mb-5 text-foreground"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: categoryIndex * 0.1 + 0.3 }}
                >
                  {category.title}
                </motion.h3>

                {/* Skills List */}
                <motion.div 
                  className="space-y-3"
                  variants={containerVariants}
                >
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      variants={skillItemVariants}
                      whileHover={{ 
                        x: 5, 
                        transition: { duration: 0.2 } 
                      }}
                      className="p-3 rounded-xl bg-secondary/50 transition-all duration-300 cursor-default hover:bg-orange-500/10 hover:shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:border-orange-500/30 border border-transparent"
                    >
                      <div className="font-medium text-foreground text-sm transition-colors duration-300 group-hover:text-orange-400">
                        {skill.name}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {skill.level}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
