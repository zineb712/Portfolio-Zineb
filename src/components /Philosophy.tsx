const Philosophy = () => {
  return (
    <section className="py-32 px-6 text-center space-y-16">
      <div>
        <h2 className="text-3xl font-bold text-pink-500">Ma Philosophie</h2>
        <p className="mt-4 max-w-2xl mx-auto">
          Le code est un outil pour créer des expériences humaines.
        </p>
      </div>

      <div>
        <h2 className="text-3xl font-bold text-purple-500">Comment je travaille</h2>
        <p className="mt-4 max-w-2xl mx-auto">
          Clean architecture, UX-first, collaboration Git, code scalable.
        </p>
      </div>

      <div>
        <h2 className="text-3xl font-bold text-blue-500">Ce que je cherche</h2>
        <p className="mt-4 max-w-2xl mx-auto">
          Une alternance 2026 en développement full stack orientée produit.
        </p>
      </div>
    </section>
  );
};

export default Philosophy;