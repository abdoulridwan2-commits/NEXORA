/*
  HERO : section principale de présentation de NEXORA.
  Elle présente la plateforme et ses avantages.
*/

// Importation des icônes professionnelles.
import { ArrowRight, BrainCircuit, Users } from "lucide-react";

// Déclaration du composant Hero.
function Hero() {
  return (
    // Conteneur principal de la section Hero.
    <main id="accueil" className="max-w-7xl mx-auto px-6 py-16 md:py-20">
      {/* Organisation du contenu en deux colonnes. */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* COLONNE GAUCHE : présentation de NEXORA. */}
        <section>
          {/* Petit texte introductif. */}
          <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Votre avenir commence aujourd'hui
          </span>

          {/* Titre principal. */}
          <h1 className="text-4xl md:text-6xl font-bold text-green-950 leading-tight mb-6">
            Préparez votre avenir.
            <span className="text-green-700"> Entreprenez avec confiance.</span>
          </h1>

          {/* Description de la plateforme. */}
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            NEXORA accompagne les fonctionnaires actifs et retraités dans la
            préparation de leur retraite, la création d'entreprises et le
            développement de leurs projets.
          </p>

          {/* Boutons d'action avec un effet lumineux discret. */}
          <div className="flex flex-wrap gap-4">
            {/* Bouton principal. */}
            <button className="group bg-green-800 hover:bg-green-700 text-white px-7 py-4 rounded-xl font-semibold shadow-lg shadow-green-800/20 hover:shadow-green-700/40 hover:-translate-y-1 transition-all duration-300 flex items-center gap-3">
              Découvrir NEXORA
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>

            {/* Bouton secondaire. */}
            <button className="border border-green-800 text-green-900 hover:bg-green-50 hover:shadow-md px-7 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center gap-3">
              En savoir plus
              <ArrowRight size={20} />
            </button>
          </div>
        </section>

        {/* COLONNE DROITE : photographie et avantages de NEXORA. */}
        <section className="relative min-h-[430px] md:min-h-[500px] rounded-3xl overflow-hidden shadow-xl shadow-green-950/15">
          {/* Photographie placée dans le dossier public/images. */}
          // Affiche la photographie choisie dans la deuxième maquette.
          <img
            src="/images/nexora-hero-photo-second-image.png"
            alt="Professionnel expérimenté dans son bureau"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Dégradé vert pour rendre le texte lisible sur la photo. */}
          <div className="absolute inset-0 bg-gradient-to-t from-green-950 via-green-950/70 to-transparent"></div>
          {/* Contenu affiché au-dessus de la photographie. */}
          <div className="relative z-10 min-h-[430px] md:min-h-[500px] p-7 md:p-10 flex flex-col justify-end text-white">
            {/* Titre de la carte. */}
            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              Votre expérience est un capital.
            </h2>

            {/* Petit trait décoratif. */}
            <div className="w-16 h-1 bg-green-400 rounded-full mb-5"></div>

            {/* Texte explicatif. */}
            <p className="text-green-50 leading-relaxed mb-7 max-w-lg">
              Transformez vos compétences, vos idées et votre expérience en
              opportunités entrepreneuriales durables.
            </p>

            {/* Présentation des deux avantages de NEXORA. */}
            <div className="grid grid-cols-2 gap-3">
              {/* Avantage : intelligence artificielle. */}
              <div className="bg-white/15 backdrop-blur-md border border-white/10 rounded-xl p-4">
                <BrainCircuit size={27} className="mb-3 text-green-300" />
                <p className="text-xl font-bold">IA</p>
                <p className="text-sm text-green-100">Assistant intelligent</p>
              </div>

              {/* Avantage : accompagnement humain. */}
              <div className="bg-white/15 backdrop-blur-md border border-white/10 rounded-xl p-4">
                <Users size={27} className="mb-3 text-green-300" />
                <p className="text-xl font-bold">+ Experts</p>
                <p className="text-sm text-green-100">Accompagnement humain</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

// Exportation du composant Hero.
export default Hero;
