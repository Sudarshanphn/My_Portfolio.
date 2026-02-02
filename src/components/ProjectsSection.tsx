import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, ChevronDown, ChevronUp, Brain, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { scrollRevealVariants } from '@/hooks/useScrollReveal';

const projects = [
  {
    id: 1,
    title: 'Women Safety Prediction ML Model',
    subtitle: 'Machine Learning • Safety Analysis',
    description: 'An intelligent ML model that predicts safety scores for different areas in Vijayawada to help women make informed decisions about their routes.',
    technologies: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib'],
    features: [
      'Predicts safety scores based on time, location, and environmental indicators',
      'Comparison of multiple ML algorithms (Random Forest, SVM, Logistic Regression)',
      'Map-based visualization for safer route suggestions',
      'Data preprocessing and feature engineering pipeline',
    ],
    icon: Brain,
    color: 'from-orange-500 to-red-500',
    // ADDED YOUR LINKS HERE
    githubUrl: 'https://github.com/Sudarshanphn',
    demoUrl: 'https://github.com/Sudarshanphn/Women-Safety-Prediction' 
  },
  {
    id: 2,
    title: 'Healthcare Management System',
    subtitle: 'Full-Stack Web Application',
    description: 'A comprehensive healthcare management platform with modern UI and robust backend for managing patient records, appointments, and medical data.',
    technologies: ['PHP', 'MySQL', 'React', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Secure user authentication and role-based access control',
      'Complete CRUD operations for patient records',
      'Appointment scheduling and management system',
      'Medication reminders and tracking',
      'Analytics dashboard with reports and insights',
      'Responsive design for all devices',
    ],
    icon: Database,
    color: 'from-blue-500 to-cyan-500',
    // ADDED YOUR LINKS HERE
    githubUrl: 'https://github.com/Sudarshanphn', 
    demoUrl: 'https://github.com/Sudarshanphn/Healthtrack-'
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });

  const IconComponent = project.icon;

  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.6, delay: index * 0.2, ease: "easeOut" as const }
    },
  };

  const featureVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({ 
      opacity: 1, 
      x: 0,
      transition: { delay: i * 0.1, duration: 0.4 }
    }),
  };

  return (
    <motion.div
      ref={cardRef}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={cardVariants}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group"
    >
      <div className="glass-card rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-500">
        <motion.div 
          className={`h-48 bg-gradient-to-br ${project.color} p-6 relative overflow-hidden`}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10">
            <motion.div 
              className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <IconComponent className="w-8 h-8 text-white" />
            </motion.div>
            <span className="text-white/80 text-sm font-medium">{project.subtitle}</span>
          </div>
          <motion.div 
            className="absolute top-4 right-4 w-20 h-20 rounded-full bg-white/10 blur-xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <div className="absolute bottom-0 right-0 w-32 h-32 rounded-tl-full bg-white/10" />
        </motion.div>

        <div className="p-6">
          <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            {project.description}
          </p>

          <motion.div 
            className="flex flex-wrap gap-2 mb-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 + index * 0.2 }}
          >
            {project.technologies.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + index * 0.2 + i * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={false}
            animate={{ height: isExpanded ? 'auto' : 0 }}
            className="overflow-hidden"
          >
            <div className="pt-4 border-t border-border">
              <h4 className="font-semibold mb-3 text-sm text-muted-foreground uppercase tracking-wide">
                Key Features
              </h4>
              <ul className="space-y-2">
                {project.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    custom={i}
                    initial="hidden"
                    animate={isExpanded ? "visible" : "hidden"}
                    variants={featureVariants}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <motion.span 
                      className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"
                      animate={isExpanded ? { scale: [0, 1.2, 1] } : {}}
                      transition={{ delay: i * 0.1 }}
                    />
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-muted-foreground hover:text-foreground"
            >
              <motion.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 mr-1" />
                ) : (
                  <ChevronDown className="w-4 h-4 mr-1" />
                )}
              </motion.span>
              {isExpanded ? 'Less' : 'More'}
            </Button>
            <div className="flex gap-2">
              {/* CORRECTED GITHUB LINK */}
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10 hover:text-primary">
                    <Github className="w-4 h-4" />
                  </Button>
                </a>
              </motion.div>
              
              {/* CORRECTED EXTERNAL LINK */}
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10 hover:text-primary">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section id="projects" className="py-24 bg-secondary/30" ref={sectionRef}>
      <div className="container mx-auto px-6">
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
            Featured Work
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Latest <span className="text-gradient">Projects</span>
          </h2>
          <motion.p 
            className="text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Showcasing my journey through code, from machine learning models to full-stack applications
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;