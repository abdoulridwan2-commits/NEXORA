/*
  SERVICES est un composant React.
  Il présente les principaux services proposés par NEXORA.
*/

function Services() {
  // return permet de définir les éléments affichés à l'écran.
  return (
    /*
      section représente une partie indépendante de la page.
      id="services" permet de retrouver cette section avec un lien.
      bg-white définit un fond blanc.
    */
    <section id="services" className="bg-white py-20">
      {/* Conteneur qui centre et limite la largeur du contenu. */}
      <div className="max-w-7xl mx-auto px-6">
        {/* INTRODUCTION DE LA SECTION */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          {/* Petit texte au-dessus du titre. */}
          <span className="text-green-700 font-semibold text-sm uppercase tracking-wider">
            Nos domaines d'accompagnement
          </span>

          {/* Titre principal de la section. */}
          <h2 className="text-3xl md:text-4xl font-bold text-green-950 mt-4 mb-5">
            Construisez votre avenir avec NEXORA
          </h2>

          {/* Description des services. */}
          <p className="text-gray-600 leading-relaxed">
            Que vous prépariez votre retraite ou souhaitiez entreprendre, NEXORA
            vous accompagne à chaque étape.
          </p>
        </div>

        {/* GRILLE DES TROIS SERVICES */}
        <div className="grid md:grid-cols-3 gap-7">
          {/* PREMIER SERVICE : PRÉPARATION À LA RETRAITE */}
          <article className="border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow">
            {/* Icône illustrative. */}
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-3xl mb-6">
              🌅
            </div>

            {/* Titre du service. */}
            <h3 className="text-xl font-bold text-green-950 mb-4">
              Préparer sa retraite
            </h3>

            {/* Description du service. */}
            <p className="text-gray-600 leading-relaxed mb-6">
              Anticipez votre transition vers la retraite, évaluez vos besoins
              et préparez votre nouvelle vie.
            </p>

            {/* Lien vers les informations du service. */}
            <a
              href="#"
              className="text-green-800 font-semibold hover:text-green-600"
            >
              En savoir plus →
            </a>
          </article>

          {/* DEUXIÈME SERVICE : CRÉATION D'ENTREPRISE */}
          <article className="border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow">
            {/* Icône illustrative. */}
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-3xl mb-6">
              💡
            </div>

            {/* Titre du service. */}
            <h3 className="text-xl font-bold text-green-950 mb-4">
              Créer son entreprise
            </h3>

            {/* Description du service. */}
            <p className="text-gray-600 leading-relaxed mb-6">
              Transformez vos idées en projets concrets, étudiez les
              opportunités et construisez votre business plan.
            </p>

            {/* Lien provisoire. */}
            <a
              href="#"
              className="text-green-800 font-semibold hover:text-green-600"
            >
              En savoir plus →
            </a>
          </article>

          {/* TROISIÈME SERVICE : DÉVELOPPEMENT DE PROJETS */}
          <article className="border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow">
            {/* Icône illustrative. */}
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-3xl mb-6">
              📈
            </div>

            {/* Titre du service. */}
            <h3 className="text-xl font-bold text-green-950 mb-4">
              Développer son projet
            </h3>

            {/* Description du service. */}
            <p className="text-gray-600 leading-relaxed mb-6">
              Bénéficiez de conseils, d'un accompagnement personnalisé et d'un
              réseau d'experts.
            </p>

            {/* Lien provisoire. */}
            <a
              href="#"
              className="text-green-800 font-semibold hover:text-green-600"
            >
              En savoir plus →
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

// Permet d'importer Services dans App.jsx.
export default Services;
