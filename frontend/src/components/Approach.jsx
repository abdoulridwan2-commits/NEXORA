/*
  APPROACH signifie approche.
  Ce composant présente les trois piliers de l'accompagnement NEXORA.
*/

// Déclaration du composant React Approach.
function Approach() {
  return (
    // Section qui présente l'approche de NEXORA.
    <section id="approach" className="bg-[#F5F8F5] py-20">
      {/* Conteneur principal qui centre le contenu. */}
      <div className="max-w-7xl mx-auto px-6">
        {/* En-tête de la section. */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          {/* Petit texte introductif. */}
          <span className="text-green-700 font-semibold text-sm uppercase tracking-wider">
            Notre approche
          </span>

          {/* Titre principal de la section. */}
          <h2 className="text-3xl md:text-4xl font-bold text-green-950 mt-4 mb-5">
            Un accompagnement qui va plus loin
          </h2>

          {/* Présentation générale de notre méthode. */}
          <p className="text-gray-600 leading-relaxed">
            Nous combinons la technologie et l'expertise humaine pour vous aider
            à transformer vos ambitions en projets concrets.
          </p>
        </div>

        {/* Grille des trois piliers de NEXORA. */}
        <div className="grid md:grid-cols-3 gap-7">
          {/* PREMIER PILIER : INTELLIGENCE ARTIFICIELLE. */}
          <article className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            {/* Icône du premier pilier. */}
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-2xl mb-6">
              <span role="img" aria-label="Intelligence artificielle">
                🤖
              </span>
            </div>

            {/* Titre du premier pilier. */}
            <h3 className="text-xl font-bold text-green-950 mb-4">
              Intelligence artificielle
            </h3>

            {/* Description du premier pilier. */}
            <p className="text-gray-600 leading-relaxed">
              Obtenez des orientations, explorez des idées d'entreprises et
              bénéficiez d'une assistance intelligente pour vos projets.
            </p>
          </article>

          {/* DEUXIÈME PILIER : EXPERTISE HUMAINE. */}
          <article className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            {/* Icône du deuxième pilier. */}
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-2xl mb-6">
              <span role="img" aria-label="Expertise humaine">
                👥
              </span>
            </div>

            {/* Titre du deuxième pilier. */}
            <h3 className="text-xl font-bold text-green-950 mb-4">
              Expertise humaine
            </h3>

            {/* Description du deuxième pilier. */}
            <p className="text-gray-600 leading-relaxed">
              Échangez avec des professionnels et des mentors pour bénéficier de
              conseils adaptés à votre situation.
            </p>
          </article>

          {/* TROISIÈME PILIER : ACCOMPAGNEMENT PERSONNALISÉ. */}
          <article className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            {/* Icône du troisième pilier. */}
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-2xl mb-6">
              <span role="img" aria-label="Objectifs">
                🎯
              </span>
            </div>

            {/* Titre du troisième pilier. */}
            <h3 className="text-xl font-bold text-green-950 mb-4">
              Accompagnement personnalisé
            </h3>

            {/* Description du troisième pilier. */}
            <p className="text-gray-600 leading-relaxed">
              Avancez selon vos objectifs, votre expérience, vos moyens et les
              réalités de votre environnement.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

// Exporte le composant pour pouvoir l'utiliser dans App.jsx.
export default Approach;
