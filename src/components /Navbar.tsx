import { useState } from "react";
import { motion } from "framer-motion";

const sections = ["hero", "projects", "skills", "experience", "contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="
        fixed top-0 left-0 w-full z-50
        bg-indigo-300/30
        backdrop-blur-xl
        border-b border-indigo-400/30
      "
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo / Nom */}
        <div className="font-bold text-xl text-indigo-900">
          Zineb Douich
        </div>

        {/* Menu Desktop */}
        <ul className="hidden md:flex gap-8 font-medium text-indigo-900">
          {sections.map((section) => (
            <li key={section}>
              <a
                href={`#${section}`}
                className="
                  hover:text-indigo-600
                  transition
                "
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        {/* Bouton Mobile */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-indigo-900 text-2xl"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <ul
          className="
            md:hidden
            flex flex-col gap-4 text-center py-6
            bg-indigo-300/40
            backdrop-blur-xl
            border-t border-indigo-400/30
            text-indigo-900
            font-medium
          "
        >
          {sections.map((section) => (
            <li key={section}>
              <a
                href={`#${section}`}
                className="block py-2 hover:text-indigo-600 transition"
                onClick={() => setIsOpen(false)}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
