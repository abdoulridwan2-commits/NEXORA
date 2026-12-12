/*
  APPROACH signifie approche.
  Ce composant explique comment NEXORA accompagne ses utilisateurs.
*/

// Déclaration du composant React Approach.
function Approach() {
  // return contient les éléments qui seront affichés à l'écran.
  return (
    /*
      section crée une nouvelle partie de la page.
      id="approach" permettra de créer un lien vers cette section.
      bg-[#F5F8F5] donne un fond vert très clair.
      py-20 ajoute de l'espace en haut et en bas.
    */
    <section id="approach" className="bg-[#F5F8F5] py-20">
      {/* Conteneur qui centre le contenu et limite sa largeur. */}
      <div className="max-w-7xl mx-auto px-6">
        {/* Présentation du titre de la section. */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          {/* Petit texte introductif. */}
          <span className="text-green-700 font-semibold text-sm uppercase tracking-wider">
            Notre approche
          </span>

          {/* Titre principal. */}
          <h2 className="text-3xl md:text-4xl font-bold text-green-950 mt-4 mb-5">
            Un accompagnement qui va plus loin
          </h2>

          {/* Description générale. */}
          <p className="text-gray-600 leading-relaxed">
            Nous combinons la technologie et l'expertise humaine pour vous aider
            à transformer vos ambitions en projets concrets.
          </p>
        </div>

        {/* Grille qui contient les trois piliers de NEXORA. */}
        <div className="grid md:grid-cols-3 gap-7">
          {/* PREMIER PILIER : INTELLIGENCE ARTIFICIELLE. */}
          <article className="bg-white rounded-2xl p-8 border border-gray-100">
            {/* Icône illustrative. */}
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-3xl mb-6">
              🤖
            </div>

            {/* Titre du premier pilier. */}
            <h3 className="text-xl font-bold text-green-950 mb-4">
              Intelligence artificielle
            </h3>

            {/* Explication du rôle de l'IA. */}
            <p className="text-gray-600 leading-relaxed">
              Obtenez des orientations, explorez des idées d'entreprises et
              bénéficiez d'une assistance intelligente pour vos projets.
            </p>
          </article>

          {/* DEUXIÈME PILIER : EXPERTISE HUMAINE. */}
          <article className="bg-white rounded-2xl p-8 border border-gray-100">
            {/* Icône illustrative. */}
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-3xl mb-6">
              👥
            </div>

            {/* Titre du deuxième pilier. */}
            <h3 className="text-xl font-bold text-green-950 mb-4">
              Expertise humaine
            </h3>

            {/* Explication de l'accompagnement humain. */}
            <p className="text-gray-600 leading-relaxed">
              Échangez avec des professionnels et des mentors pour bénéficier de
              conseils adaptés à votre situation.
            </p>
          </article>

          {/* TROISIÈME PILIER : ACCOMPAGNEMENT PERSONNALISÉ. */}
          <article className="bg-white rounded-2xl p-8 border border-gray-100">
            {/* Icône illustrative. */}
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-3xl mb-6">
              🎯
            </div>

            {/* Titre du troisième pilier. */}
            <h3 className="text-xl font-bold text-green-950 mb-4">
              Accompagnement personnalisé
            </h3>

            {/* Explication de la personnalisation. */}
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

// Rend Approach disponible pour les autres fichiers React.
export default Approac;
