import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-primary text-sm tracking-widest uppercase mb-2">About Me</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-8">Professional Summary</h3>
          <div className="card-gradient glow-border rounded-xl p-8">
            <p className="text-secondary-foreground leading-relaxed text-lg">
              Full-Stack Developer with <span className="text-primary font-semibold">2 years of experience</span> specializing in React.js, JavaScript, and modern
              frontend development. Experienced in building responsive web applications, integrating REST
              APIs, and contributing to backend development using Node.js, Express.js, and MongoDB. Strong
              understanding of full software development lifecycle, reusable component architecture, and
              production deployment.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
