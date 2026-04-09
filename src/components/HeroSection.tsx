import { motion } from "framer-motion";
import { ChevronDown, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImg from "@/assets/profile.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(330_65%_55%/0.06)_1px,transparent_1px),linear-gradient(90deg,hsl(330_65%_55%/0.06)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(330_65%_55%/0.08)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="shrink-0"
        >
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden ring-4 ring-primary/30 shadow-xl">
            <img
              src={profileImg}
              alt="Revathi Parisarla"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </motion.div>

        {/* Text Content */}
        <div className="text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-primary text-sm tracking-widest uppercase mb-4">
              Full-Stack Developer
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
          >
            <span className="text-foreground">Revathi</span>{" "}
            <span className="text-gradient">Parisarla</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-4"
          >
            Building responsive, performant web applications with React.js, Node.js & modern technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center justify-center md:justify-start gap-4 text-muted-foreground text-sm mb-10"
          >
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-primary" /> Hyderabad, India</span>
            <span className="flex items-center gap-1"><Phone className="w-4 h-4 text-primary" /> +91 6303268572</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center justify-center md:justify-start gap-4 flex-wrap"
          >
            <a href="#contact">
              <Button variant="hero" size="lg" className="text-base px-8">
                <Mail className="w-5 h-5 mr-2" /> Get In Touch
              </Button>
            </a>
            <a href="https://github.com/Revathi123-git" target="_blank" rel="noopener noreferrer">
              <Button variant="heroOutline" size="lg">
                <Github className="w-5 h-5 mr-2" /> GitHub
              </Button>
            </a>
            <a href="https://www.linkedin.com/in/revathi-parisarla-3691a9367" target="_blank" rel="noopener noreferrer">
              <Button variant="heroOutline" size="lg">
                <Linkedin className="w-5 h-5 mr-2" /> LinkedIn
              </Button>
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <a href="#about">
          <ChevronDown className="w-6 h-6 text-primary animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
