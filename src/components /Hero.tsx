import { motion } from "framer-motion";
import photo from "../assets/IMG_1941.jpg";
import cv from "../assets/CV ZINEB.pdf";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[85vh] flex flex-col md:flex-row items-center px-6 py-12 overflow-hidden bg-transparent"
    >
      {/* Fond animé léger */}
      <div className="absolute inset-0 -z-10">
        <div className="w-full h-full bg-gradient-to-br from-blue-300 via-purple-300 to-pink-300 opacity-20 animate-pulse"></div>
      </div>

      {/* Texte à gauche */}
      <motion.div
        className="flex-1 text-center md:text-left md:pr-8"
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-white">
          Zineb <span className="text-pink-400">Douich</span>
        </h1>
        <h2 className="text-2xl md:text-3xl text-purple-300 mb-6">
          Développeuse Web Full Stack
        </h2>
        <p className="max-w-lg text-gray-200 mb-6 text-lg md:text-xl">
          Étudiante à Ada Tech School, passionnée par la création d’applications web modernes et interactives.
          Je développe des projets en React, Tailwind CSS, Python et bien plus encore, avec une attention particulière
          à l’expérience utilisateur et au design responsive.
        </p>
        <p className="max-w-lg text-gray-200 mb-8 text-md md:text-lg">
          Je suis actuellement à la recherche d’une alternance à partir de juin 2026 pour continuer à apprendre et mettre en pratique mes compétences dans des projets réels.
        </p>

        <div className="flex gap-4 flex-wrap justify-center md:justify-start">
          <a
            href="#projects"
            className="px-6 py-3 bg-pink-400 rounded-lg hover:bg-purple-600 transition-all font-medium shadow-lg hover:shadow-2xl"
          >
            Voir mes projets
          </a>
          <a
            href={cv}
            download
            className="px-6 py-3 bg-pink-400 rounded-lg hover:bg-purple-600 transition-all font-medium shadow-lg hover:shadow-2xl"
          >
            Télécharger CV
          </a>
        </div>
      </motion.div>

      {/* Photo à droite */}
      <motion.div
        className="flex-1 flex justify-center md:justify-end mt-10 md:mt-0"
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <img
          src={photo}
          alt="Zineb Douich"
          className="
            w-72 h-72 md:w-96 md:h-96
            object-cover rounded-xl border-4 border-purple-300
            transition-transform duration-500
            hover:scale-105 hover:rotate-2 hover:shadow-2xl
          "
        />
      </motion.div>
    </section>
  );
};

export default Hero;
