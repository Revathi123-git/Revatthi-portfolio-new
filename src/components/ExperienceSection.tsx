import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Frontend Developer (React JS / Partial Full-Stack)",
    company: "Thrivfull Technologies Pvt Ltd",
    period: "Feb 2024 – Present",
    points: [
      "Developed responsive web applications using React.js, JavaScript, HTML5, CSS3, and Bootstrap.",
      "Built reusable UI components to improve development efficiency and maintain consistency.",
      "Integrated multiple REST APIs for dynamic data rendering and seamless user interaction.",
      "Collaborated with backend developers to implement new features and enhance functionality.",
      "Contributed to backend tasks using Node.js and Express.js for selected modules.",
      "Used Git and GitHub for version control and participated in Agile sprints.",
      "Optimized frontend performance and resolved production issues.",
    ],
  },
  {
    title: "Freelance Full-Stack Developer",
    company: "Self-Employed",
    period: "2023 – Present",
    points: [
      "Built and deployed full-stack apps using React.js, Node.js, Express.js, and MongoDB.",
      "Developed JWT-based user authentication and secure admin dashboards.",
      "Designed CRUD operations and integrated third-party APIs.",
      "Created a web application for electronic scrap purchasing with MongoDB data storage.",
      "Deployed applications with custom domain setup, SSL configuration, and hosting on Vercel and Render.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-primary text-sm tracking-widest uppercase mb-2">Career</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-12">Work Experience</h3>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative pl-12 md:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-2 md:left-4 top-1 w-5 h-5 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                  <Briefcase className="w-2.5 h-2.5 text-primary" />
                </div>

                <div className="card-gradient glow-border rounded-xl p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-semibold text-foreground">{exp.title}</h4>
                      <p className="text-primary font-mono text-sm">{exp.company}</p>
                    </div>
                    <span className="text-muted-foreground text-sm font-mono mt-1 md:mt-0">{exp.period}</span>
                  </div>
                  <ul className="space-y-2">
                    {exp.points.map((point, j) => (
                      <li key={j} className="text-secondary-foreground text-sm flex items-start gap-2">
                        <span className="text-primary mt-1.5 shrink-0">▸</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
