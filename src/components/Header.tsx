import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Download, Menu, X, Home, User, Code2, FolderOpen, MapPin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';

const navLinks = [
  { name: 'Home', href: '#home', icon: Home },
  { name: 'About', href: '#about', icon: User },
  { name: 'Skills', href: '#skills', icon: Code2 },
  { name: 'Projects', href: '#projects', icon: FolderOpen },
  { name: 'Journey', href: '#journey', icon: MapPin },
  { name: 'Contact', href: '#contact', icon: Mail },
];

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
  size: number;
  color: string;
}

const Header = () => {
  const [isDark, setIsDark] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const createRipple = (event: React.MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const newRipple = { id: Date.now(), x, y };
    setRipples((prev) => [...prev, newRipple]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  };

  const createParticleBurst = (event: React.MouseEvent<HTMLButtonElement>, toLight: boolean) => {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const colors = toLight 
      ? ['hsl(45, 100%, 60%)', 'hsl(35, 100%, 55%)', 'hsl(25, 100%, 50%)', 'hsl(16, 100%, 60%)'] // Sun colors
      : ['hsl(220, 60%, 50%)', 'hsl(250, 60%, 60%)', 'hsl(280, 50%, 55%)', 'hsl(200, 70%, 50%)']; // Moon colors
    
    const newParticles: Particle[] = [];
    const particleCount = 12;
    
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * 360;
      newParticles.push({
        id: Date.now() + i,
        x: centerX,
        y: centerY,
        angle,
        distance: 60 + Math.random() * 40,
        size: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 800);
  };

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    createRipple(event);
    createParticleBurst(event, isDark);
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-card shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.02 }}
          >
            <motion.span 
              className="text-2xl font-bold flex cursor-pointer"
              onHoverStart={() => {}}
              onHoverEnd={() => {}}
            >
              {'portfolio'.split('').map((letter, index) => (
                <motion.span
                  key={index}
                  className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] bg-clip-text text-transparent inline-block"
                  initial={{ opacity: 0, y: 20, rotateX: 90 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    rotateX: 0,
                    backgroundPosition: ['0% center', '200% center'],
                  }}
                  transition={{ 
                    opacity: { delay: 0.5 + index * 0.08, duration: 0.4 },
                    y: { delay: 0.5 + index * 0.08, duration: 0.4, ease: 'easeOut' },
                    rotateX: { delay: 0.5 + index * 0.08, duration: 0.4, ease: 'easeOut' },
                    backgroundPosition: { 
                      delay: 0.5 + index * 0.08,
                      duration: 3, 
                      repeat: Infinity, 
                      ease: 'linear' 
                    }
                  }}
                  whileHover={{ 
                    y: [0, -8, 0],
                    scale: 1.15,
                    textShadow: '0 0 20px hsl(16 100% 60% / 0.6)',
                    transition: { 
                      y: { duration: 0.4, ease: 'easeOut' },
                      scale: { duration: 0.2 }
                    }
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors font-medium relative group"
                whileHover={{ y: -2 }}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              ref={buttonRef}
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={isDark ? 'sun' : 'moon'}
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.3, ease: "easeOut" as const }}
                >
                  {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </motion.div>
              </AnimatePresence>
              {ripples.map((ripple) => (
                <motion.span
                  key={ripple.id}
                  className="absolute rounded-full bg-primary/30 pointer-events-none"
                  style={{ left: ripple.x, top: ripple.y }}
                  initial={{ width: 0, height: 0, x: 0, y: 0, opacity: 1 }}
                  animate={{ width: 80, height: 80, x: -40, y: -40, opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" as const }}
                />
              ))}
            </Button>
            <a href="/resume/Sudarshan_Resume.pdf" target="_blank" rel="noopener noreferrer">
              <Button className="rounded-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground glow-effect">
                <Download className="w-4 h-4" />
                Resume
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden rounded-full"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </Button>
        </nav>

        {/* Mobile Sidebar */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetContent 
            side="right" 
            className="w-[300px] sm:w-[350px] glass-card border-l border-border/50 p-0 overflow-hidden"
          >
            {/* Decorative Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/10 blur-3xl"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-accent/10 blur-3xl"
                animate={{ 
                  scale: [1.2, 1, 1.2],
                  opacity: [0.2, 0.4, 0.2]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            <SheetHeader className="p-6 pb-4 border-b border-border/50">
              <SheetTitle className="flex items-center gap-2">
                <motion.span 
                  className="text-xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] bg-clip-text text-transparent"
                  animate={{ backgroundPosition: ['0% center', '200% center'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                >
                  portfolio
                </motion.span>
              </SheetTitle>
            </SheetHeader>

            <nav className="flex flex-col p-6 gap-2 relative z-10">
              {navLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="group flex items-center gap-4 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-all duration-300 relative overflow-hidden"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ 
                      delay: index * 0.1,
                      duration: 0.4,
                      ease: "easeOut"
                    }}
                    whileHover={{ x: 8 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Hover glow effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
                      layoutId={`nav-bg-${link.name}`}
                    />
                    
                    {/* Icon with bounce animation */}
                    <motion.div
                      className="relative z-10 p-2 rounded-lg bg-secondary/50 group-hover:bg-primary/20 transition-colors duration-300"
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.4 }}
                    >
                      <Icon className="w-5 h-5 text-primary" />
                    </motion.div>
                    
                    {/* Link text */}
                    <span className="relative z-10 font-medium text-lg">
                      {link.name}
                    </span>
                    
                    {/* Arrow indicator on hover */}
                    <motion.span
                      className="ml-auto text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={{ x: -10 }}
                      whileHover={{ x: 0 }}
                    >
                      →
                    </motion.span>
                  </motion.a>
                );
              })}
            </nav>

            {/* Bottom Actions */}
            <motion.div 
              className="absolute bottom-0 left-0 right-0 p-6 border-t border-border/50 bg-background/50 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
            >
              <div className="flex items-center justify-between gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleTheme}
                  className="rounded-full relative overflow-hidden h-12 w-12 border border-border/50"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={isDark ? 'sun-mobile' : 'moon-mobile'}
                      initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.3, ease: "easeOut" as const }}
                    >
                      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </motion.div>
                  </AnimatePresence>
                </Button>
                <a 
                  href="./Latest_Resume.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button className="w-full rounded-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground glow-effect h-12">
                    <Download className="w-4 h-4" />
                    Download Resume
                  </Button>
                </a>
              </div>
            </motion.div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Particle Burst Effect */}
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="fixed pointer-events-none z-[100] rounded-full"
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              backgroundColor: particle.color,
              boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
            }}
            initial={{ 
              x: 0, 
              y: 0, 
              scale: 1, 
              opacity: 1 
            }}
            animate={{ 
              x: Math.cos(particle.angle * Math.PI / 180) * particle.distance,
              y: Math.sin(particle.angle * Math.PI / 180) * particle.distance,
              scale: 0,
              opacity: 0,
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 0.7, 
              ease: "easeOut" as const,
            }}
          />
        ))}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;