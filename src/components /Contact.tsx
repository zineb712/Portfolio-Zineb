import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="bg-indigo-300/30 text-gray-100 py-16 px-6">
      <motion.div
        className="max-w-2xl mx-auto text-center space-y-6"
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-bold text-center mb-12 text-pink-400">Contact</h2>
        <p className="text-lg">
          Email :{" "}
          <a href="mailto:zinebdouich08@gmail.com" className="text-pink-400 font-semibold hover:underline">
            zinebdouich08@gmail.com
          </a>
        </p>
        <p className="text-lg">
          Téléphone :{" "}
          <a href="tel:0762943509" className="text-pink-400 font-semibold hover:underline">
            07 62 94 35 09
          </a>
        </p>
        <p className="text-lg max-w-xl mx-auto">
          Vous pouvez aussi me contacter via LinkedIn ou GitHub pour plus d’informations.
        </p>
      </motion.div>
    </section>
  );
};

export default Contact;
