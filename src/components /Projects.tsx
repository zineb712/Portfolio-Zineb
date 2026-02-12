import { motion } from "framer-motion";
import { projects } from "../data/projects"; // ou le chemin vers ton fichier projects.js

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 bg-transparent">
      <h2 className="text-4xl font-bold text-center mb-12 text-white">
        Projets
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-gray-900 p-6 rounded-xl transition-transform hover:scale-105 hover:shadow-2xl"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
            <p className="text-gray-300 mt-2">{project.desc}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="bg-pink-400 text-white px-2 py-1 rounded text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-pink-400 font-semibold hover:underline"
              >
                Voir le projet
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
