/*
  HERO : section principale de présentation de NEXORA.
  Elle présente la mission de la plateforme, ses avantages
  et oriente les visiteurs vers les principales fonctionnalités.
*/

// Importation des icônes Lucide React.
import { ArrowRight, BrainCircuit, Users, ShieldCheck } from "lucide-react";

// Link permet de naviguer vers les pages de l'application.
import { Link } from "react-router-dom";

// Déclaration du composant Hero.
function Hero() {
  return (
    // Section principale de la page d'accueil.
    <main
      id="accueil"
      className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24"
    >
      {/* Organisation du contenu en deux colonnes sur grand écran. */}
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* COLONNE GAUCHE : présentation de NEXORA. */}
        <section>
          {/* Petit badge introductif */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2 text-sm font-semibold text-green-800">
            <ShieldCheck size={17} />
            Votre avenir commence aujourd'hui
          </div>

          {/* Titre principal de la plateforme */}
          <h1 className="mb-7 text-4xl font-extrabold leading-[1.15] tracking-tight text-green-950 sm:text-5xl lg:text-6xl">
            Préparez votre avenir.
            <span className="mt-2 block bg-gradient-to-r from-green-700 to-green-500 bg-clip-text text-transparent">
              Entreprenez avec confiance.
            </span>
          </h1>

          {/* Description de la mission de NEXORA */}
          <p className="mb-8 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
            NEXORA accompagne les fonctionnaires actifs et retraités dans la
            préparation de leur retraite, la création d'entreprises et le
            développement de leurs projets.
          </p>

          {/* Boutons d'action */}
          <div className="flex flex-col gap-4 sm:flex-row">
            {/* Bouton principal : découvrir les services */}
            <a
              href="#services"
              className="group flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-green-800 to-green-950 px-7 py-4 font-semibold text-white shadow-lg shadow-green-900/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-900/30"
            >
              Découvrir NEXORA
              <ArrowRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            {/* Bouton secondaire : accéder aux informations */}
            <a
              href="#approach"
              className="flex items-center justify-center gap-3 rounded-xl border border-green-800/20 bg-white px-7 py-4 font-semibold text-green-900 transition duration-300 hover:border-green-700 hover:bg-green-50"
            >
              En savoir plus
              <ArrowRight size={19} />
            </a>
          </div>

          {/* Informations complémentaires sur l'approche NEXORA */}
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-gray-100 pt-7">
            {/* Premier élément : accompagnement intelligent */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-50 text-green-700">
                <BrainCircuit size={17} />
              </span>
              Intelligence artificielle
            </div>

            {/* Deuxième élément : expertise humaine */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-50 text-green-700">
                <Users size={17} />
              </span>
              Expertise humaine
            </div>
          </div>
        </section>

        {/* COLONNE DROITE : photographie et avantages de NEXORA. */}
        <section className="relative mx-auto w-full max-w-xl">
          {/* Décoration derrière la photographie */}
          <div className="absolute -right-4 -top-4 h-32 w-32 rounded-3xl bg-green-100 sm:-right-6 sm:-top-6"></div>

          <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-3xl bg-green-200/60 sm:-bottom-6 sm:-left-6"></div>

          {/* Carte contenant la photographie */}
          <div className="relative min-h-[480px] overflow-hidden rounded-3xl bg-green-950 shadow-2xl shadow-green-950/20 sm:min-h-[540px]">
            {/* Photographie principale de NEXORA */}
            <img
              src="/images/nexora-hero-photo-second-image.png"
              alt="Professionnel expérimenté dans son environnement de travail"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Dégradé pour assurer la lisibilité du texte */}
            <div className="absolute inset-0 bg-gradient-to-t from-green-950 via-green-950/60 to-transparent"></div>

            {/* Contenu positionné au-dessus de la photographie */}
            <div className="relative z-10 flex min-h-[480px] flex-col justify-end p-6 text-white sm:min-h-[540px] sm:p-9">
              {/* Badge de présentation */}
              <span className="mb-5 w-fit rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-green-50 backdrop-blur-md">
                L'expérience au service de l'avenir
              </span>

              {/* Titre de la carte */}
              <h2 className="mb-4 max-w-lg text-3xl font-bold leading-tight sm:text-4xl">
                Votre expérience est un capital.
              </h2>

              {/* Trait décoratif */}
              <div className="mb-5 h-1 w-16 rounded-full bg-green-400"></div>

              {/* Texte explicatif */}
              <p className="mb-7 max-w-lg text-sm leading-7 text-green-50 sm:text-base">
                Transformez vos compétences, vos idées et votre expérience en
                opportunités entrepreneuriales durables.
              </p>

              {/* Présentation des deux piliers de NEXORA */}
              <div className="grid grid-cols-2 gap-3">
                {/* Pilier : intelligence artificielle */}
                <div className="rounded-xl border border-white/15 bg-white/15 p-4 backdrop-blur-md transition duration-300 hover:bg-white/20">
                  <BrainCircuit size={27} className="mb-3 text-green-300" />

                  <p className="text-xl font-bold">IA</p>

                  <p className="mt-1 text-xs leading-5 text-green-100 sm:text-sm">
                    Assistant intelligent
                  </p>
                </div>

                {/* Pilier : accompagnement humain */}
                <div className="rounded-xl border border-white/15 bg-white/15 p-4 backdrop-blur-md transition duration-300 hover:bg-white/20">
                  <Users size={27} className="mb-3 text-green-300" />

                  <p className="text-xl font-bold">Experts</p>

                  <p className="mt-1 text-xs leading-5 text-green-100 sm:text-sm">
                    Accompagnement humain
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

// Exportation du composant pour son utilisation dans Home.jsx.
export default Hero;
