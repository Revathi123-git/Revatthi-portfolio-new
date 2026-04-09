import { motion } from "framer-motion";

const skillCategories = [
  { title: "Frontend", skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Bootstrap"] },
  { title: "Backend", skills: ["Node.js", "Express.js"] },
  { title: "Database", skills: ["MongoDB"] },
  { title: "API & Auth", skills: ["RESTful APIs", "JWT Authentication"] },
  { title: "Tools", skills: ["Git", "GitHub", "VS Code"] },
  { title: "Deployment", skills: ["Vercel", "Render", "Netlify"] },
  { title: "Other", skills: ["Responsive Design", "CRUD Operations", "Agile"] },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-primary text-sm tracking-widest uppercase mb-2">Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-12">Technical Skills</h3>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="card-gradient glow-border rounded-xl p-6"
            >
              <h4 className="text-primary font-mono text-sm font-medium mb-4">{cat.title}</h4>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
