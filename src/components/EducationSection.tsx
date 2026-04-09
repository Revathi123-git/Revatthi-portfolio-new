import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const EducationSection = () => {
  return (
    <section id="education" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-primary text-sm tracking-widest uppercase mb-2">Education</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-12">Academic Background</h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="card-gradient glow-border rounded-xl p-8 flex items-start gap-5"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h4 className="text-lg font-semibold text-foreground">Bachelor of Commerce (Computers)</h4>
            <p className="text-primary font-mono text-sm">Osmania University</p>
            <p className="text-muted-foreground text-sm mt-1">2023 · Hyderabad, India</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
