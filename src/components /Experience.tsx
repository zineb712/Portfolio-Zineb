import { motion } from "framer-motion";
const experiences = [
  {
    title: "Stagiaire – Conseil supérieur du pouvoir judiciaire",
    date: "Octobre - Décembre 2024",
    description:
      "Création d'une application pour la gestion des affaires disciplinaires des magistrats et automatisation du suivi des décisions.",
  },
  {
    title: "Projet Académique – Stabilisateur Laser",
    date: "Janv 2024 - Janv 2025",
    description:
      "Conception d’un système de correction en temps réel basé sur Arduino et capteur piézoélectrique.",
  },
  {
    title: "Projet Académique – Traqueur Solaire",
    date: "Janv 2025 - Mars 2025",
    description:
      "Pilotage d’un moteur servo pour suivre automatiquement le soleil via capteurs de luminosité (LDR).",
  },
  
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6 bg-transparent">
      <h2 className="text-4xl font-bold text-center mb-16 text-white">
        Expériences professionnelles & académiques
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {experiences.map((exp, index) => (
           <motion.div
            key={index}
            className="bg-gray-900 p-6 rounded-xl"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-white">{exp.title}</h3>
            <p className="text-gray-400 italic">{exp.date}</p>
            <p className="mt-3 text-gray-300">{exp.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
