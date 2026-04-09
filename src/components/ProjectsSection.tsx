import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Homeopathy & Ayurveda E-Commerce",
    description: "Full-featured e-commerce web application with product listing, cart, favorites, checkout, and search/filter functionality.",
    tech: ["React.js", "Bootstrap", "REST API"],
    highlights: [
      "Product listing, detail, cart & favorites features",
      "Search and category filtering for product discovery",
      "Responsive layouts with reusable components",
      "API-based product data with consistent UI/UX",
    ],
  },
  {
    title: "Electronic Scrap Purchasing Platform",
    description: "Full-stack web application enabling customers to sell electronic scrap devices with secure authentication and admin dashboard.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    highlights: [
      "Validated device submission form with MongoDB storage",
      "JWT-based auth and protected admin dashboard",
      "WhatsApp contact integration for communication",
      "Custom domain with SSL and hosting deployment",
    ],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-mono text-primary text-sm tracking-widest uppercase mb-2">Portfolio</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-12">Featured Projects</h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group card-gradient glow-border rounded-xl p-8 hover:shadow-[0_0_40px_-10px_hsl(172_66%_50%/0.25)] transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <h4 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h4>
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-1" />
              </div>

              <p className="text-secondary-foreground text-sm mb-6 leading-relaxed">{project.description}</p>

              <ul className="space-y-2 mb-6">
                {project.highlights.map((h, j) => (
                  <li key={j} className="text-muted-foreground text-sm flex items-start gap-2">
                    <span className="text-primary mt-0.5">◆</span> {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="font-mono text-xs text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {t}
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

export default ProjectsSection;
