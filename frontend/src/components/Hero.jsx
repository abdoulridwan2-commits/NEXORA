/*
  HERO : section principale de présentation.
  Elle permet aux visiteurs de comprendre rapidement
  ce que propose la plateforme NEXORA.
*/

// Déclaration du composant React Hero.
function Hero() {
  // return indique les éléments que React doit afficher.
  return (
    /*
      main représente le contenu principal de la page.
      max-w-7xl : limite la largeur du contenu.
      mx-auto : centre le conteneur horizontalement.
      px-6 : ajoute un espace intérieur à gauche et à droite.
      py-20 : ajoute un espace intérieur en haut et en bas.
    */
    <main className="max-w-7xl mx-auto px-6 py-20">
      {/*
        grid : organise les éléments sous forme de grille.
        md:grid-cols-2 : crée deux colonnes sur écran moyen ou grand.
        gap-12 : ajoute un espace entre les colonnes.
        items-center : aligne les colonnes verticalement au centre.
      */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* PREMIÈRE COLONNE : présentation de NEXORA */}
        <section>
          {/* Petit texte introductif au-dessus du titre. */}
          <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Votre avenir commence aujourd'hui
          </span>

          {/* Titre principal de la plateforme. */}
          <h1 className="text-4xl md:text-6xl font-bold text-green-950 leading-tight mb-6">
            Préparez votre avenir.
            {/* span permet de styliser une partie du titre séparément. */}
            <span className="text-green-700"> Entreprenez avec confiance.</span>
          </h1>

          {/* Présentation des services proposés par NEXORA. */}
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            NEXORA accompagne les fonctionnaires actifs et retraités dans la
            préparation de leur retraite, la création d'entreprises et le
            développement de leurs projets.
          </p>

          {/* Conteneur des deux boutons d'action. */}
          <div className="flex flex-wrap gap-4">
            {/* Premier bouton : découvrir la plateforme. */}
            <button className="bg-green-800 hover:bg-green-900 text-white px-7 py-4 rounded-xl font-semibold">
              Découvrir NEXORA
            </button>

            {/* Deuxième bouton : obtenir plus d'informations. */}
            <button className="border border-green-800 text-green-900 hover:bg-green-50 px-7 py-4 rounded-xl font-semibold">
              En savoir plus
            </button>
          </div>
        </section>

        {/* DEUXIÈME COLONNE : avantages de la plateforme. */}
        <section className="bg-green-900 rounded-3xl p-10 text-white min-h-[350px] flex flex-col justify-center">
          {/* Illustration temporaire avec un emoji. */}
          <div className="text-5xl mb-6">🌱</div>

          {/* Titre de présentation des avantages. */}
          <h2 className="text-3xl font-bold mb-4">
            Votre expérience est un capital.
          </h2>

          {/* Texte explicatif. */}
          <p className="text-green-100 leading-relaxed">
            Transformez vos compétences, vos idées et votre expérience en
            opportunités entrepreneuriales durables.
          </p>

          {/* Grille contenant deux avantages. */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            {/* Premier avantage : intelligence artificielle. */}
            <div className="bg-white/10 rounded-xl p-4">
              <p className="text-2xl font-bold">IA</p>
              <p className="text-sm text-green-100">Assistant intelligent</p>
            </div>

            {/* Deuxième avantage : accompagnement humain. */}
            <div className="bg-white/10 rounded-xl p-4">
              <p className="text-2xl font-bold">+ Experts</p>
              <p className="text-sm text-green-100">Accompagnement humain</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

// export default permet d'utiliser Hero dans App.jsx.
export default Hero;
