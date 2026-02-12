import { motion } from "framer-motion";

const categories = {
  "Front-end": ["React", "Tailwind CSS", "HTML5 / CSS3", "JavaScript", "TypeScript"],
  "Back-end": ["Node.js", "Express", "Python", "PostgreSQL", "MySQL"],
  "Outils & IDE": ["VS Code", "Git / GitHub", "Postman", "Eclipse", "Docker"],

};

const mastery = [
  { name: "Front-end", percent: 95 },
  { name: "Back-end", percent: 90 },
  { name: "UI / UX", percent: 85 },
  { name: "Linux", percent: 80 },
  { name: "Sécurité & Architecture", percent: 85 },
  { name: "Bases de données", percent: 88 },
];

const Skills = () => {
  return (
    <section id="skills" className="py-28 px-6">
      <h2 className="text-4xl font-bold text-center mb-16 text-white">
        Compétences & Technologies
      </h2>

      {/* Catégories */}
      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20"
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {Object.entries(categories).map(([cat, list], i) => (
          <div
            key={i}
            className="rounded-3xl p-[1px] bg-gradient-to-br from-blue-300 via-purple-300 to-pink-300"
          >
            <div className="h-full rounded-3xl bg-white/70 backdrop-blur-xl p-6">
              <h3 className="text-xl font-semibold mb-4 text-indigo-900">{cat}</h3>
              <ul className="space-y-2">
                {list.map((skill, j) => (
                  <li
                    key={j}
                    className={`
                      text-indigo-800 font-medium
                      transition-all duration-700
                      ${j % 2 === 0 ? "animate-slide-in-left" : "animate-slide-in-right"}
                    `}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Niveaux de maîtrise */}
      <motion.div
        className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8"
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {mastery.map((m, i) => (
          <div key={i} className="bg-white/70 backdrop-blur-xl p-6 rounded-3xl">
            <div className="flex justify-between mb-2 font-semibold text-indigo-900">
              <span>{m.name}</span>
              <span>{m.percent}%</span>
            </div>
            <div className="w-full h-3 bg-indigo-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full transition-all duration-1000"
                style={{ width: `${m.percent}%` }}
              />
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
