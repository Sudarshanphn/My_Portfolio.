import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Briefcase, Code, Sparkles } from 'lucide-react';
import { scrollRevealVariants } from '@/hooks/useScrollReveal';

const journeyItems = [
  {
    year: '2023 - 2027',
    title: 'B.Tech Computer Science',
    organization: 'SRM University, Andhra Pradesh',
    description: 'Specializing in AI & Machine Learning with a CGPA of 7.5 (till 5th semester). Focusing on building strong foundations in algorithms, data structures, and intelligent systems.',
    type: 'education',
    icon: GraduationCap,
    highlights: ['AIML Specialization', 'Data Science Focus', 'Real-world Projects'],
  },
  {
    year: '2024',
    title: 'Pentaho Data Integration Internship',
    organization: 'SRM University',
    description: 'Hands-on experience building and optimizing ETL pipelines, working with data cleaning, transformation, and SQL querying.',
    type: 'experience',
    icon: Briefcase,
    highlights: [
      'ETL Pipeline Development',
      'Data Cleaning & Transformation',
      'SQL Querying & Data Modeling',
      'ML Model Integration',
      'Flask/Streamlit Deployment',
    ],
  },
  {
    year: 'Ongoing',
    title: 'ML & AI Projects',
    organization: 'Self-Learning & Development',
    description: 'Continuous learning through building real-world projects, exploring new frameworks, and contributing to open-source.',
    type: 'development',
    icon: Code,
    highlights: ['TensorFlow/Keras', 'Scikit-Learn', 'Data Visualization', 'Web Development'],
  },
];

const JourneySection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -60, scale: 0.95 },
    visible: { 
      opacity: 1, 
      x: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" as const }
    },
  };

  const dotVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 300, damping: 20 }
    },
  };

  const highlightVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: i * 0.1, duration: 0.3 }
    }),
  };

  return (
    <section id="journey" className="py-24 relative overflow-hidden" ref={sectionRef}>
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2 }}
          className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" 
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="absolute bottom-1/4 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" 
        />
      </div>

      <div className="container mx-auto px-6 relative">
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
            My Journey
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Education & <span className="text-gradient">Experience</span>
          </h2>
          <motion.p 
            className="text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            From classroom learning to real-world applications — my path in tech
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <motion.div 
          className="max-w-4xl mx-auto relative"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {/* Vertical Line */}
          <motion.div 
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ originY: 0 }}
          />

          {journeyItems.map((item, index) => {
            const IconComponent = item.icon;
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative mb-12 md:mb-16 ${
                  isLeft ? 'md:pr-[50%] md:text-right' : 'md:pl-[50%] md:text-left'
                } pl-20 md:pl-0`}
              >
                {/* Timeline Dot */}
                <motion.div
                  variants={dotVariants}
                  whileHover={{ scale: 1.2 }}
                  className={`absolute left-4 md:left-1/2 top-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center transform md:-translate-x-1/2 glow-effect z-10`}
                >
                  <IconComponent className="w-4 h-4 text-primary-foreground" />
                </motion.div>

                {/* Content Card */}
                <motion.div
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className={`glass-card rounded-2xl p-6 hover:shadow-lg transition-all duration-300 ${
                    isLeft ? 'md:mr-12' : 'md:ml-12'
                  }`}
                >
                  {/* Year Badge */}
                  <motion.span 
                    className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-3"
                    whileHover={{ scale: 1.05 }}
                  >
                    {item.year}
                  </motion.span>

                  <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                  <p className="text-primary font-medium mb-3">{item.organization}</p>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Highlights */}
                  <div className={`flex flex-wrap gap-2 ${isLeft ? 'md:justify-end' : ''}`}>
                    {item.highlights.map((highlight, i) => (
                      <motion.span
                        key={i}
                        custom={i}
                        variants={highlightVariants}
                        whileHover={{ scale: 1.05 }}
                        className="px-2 py-1 rounded-lg bg-secondary text-secondary-foreground text-xs font-medium"
                      >
                        {highlight}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}

          {/* Future indicator */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-center pl-20 md:pl-0"
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 text-primary font-medium"
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles className="w-4 h-4" />
              More to come...
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default JourneySection;
