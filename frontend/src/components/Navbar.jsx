/*
  Navbar signifie Navigation Bar (barre de navigation).
  Ce composant représente le menu supérieur de NEXORA.
*/

// On crée un composant React appelé Navbar.
function Navbar() {
  // return permet de retourner les éléments à afficher.
  return (
    // header représente l'en-tête de notre page.
    // bg-white : fond blanc.
    // border-b : ajoute une bordure en bas.
    // border-gray-100 : couleur très claire de la bordure.
    <header className="bg-white border-b border-gray-100">
      {/* nav regroupe les éléments de navigation. */}
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* LOGO : nom et symbole de NEXORA */}
        <div className="flex items-center gap-2">
          {/* Bloc vert contenant la lettre N */}
          <div className="w-10 h-10 bg-green-800 rounded-xl flex items-center justify-center">
            {/* text-white : texte blanc.
                text-xl : taille du texte.
                font-bold : texte en gras. */}
            <span className="text-white text-xl font-bold">N</span>
          </div>

          {/* Nom de la plateforme */}
          <span className="text-2xl font-bold text-green-900">NEXORA</span>
        </div>

        {/* MENU : liens de navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {/* href="#" est provisoire : le lien ne navigue pas encore. */}
          <a href="#" className="hover:text-green-700">
            Accueil
          </a>

          <a href="#" className="hover:text-green-700">
            Nos services
          </a>

          <a href="#" className="hover:text-green-700">
            Opportunités
          </a>

          <a href="#" className="hover:text-green-700">
            À propos
          </a>
        </div>

        {/* ACTIONS : boutons de connexion et d'inscription */}
        <div className="flex items-center gap-3">
          {/* hidden sm:block : bouton masqué sur les petits écrans,
              visible à partir du breakpoint sm. */}
          <button className="hidden sm:block text-green-900 font-semibold">
            Connexion
          </button>

          {/* Bouton d'inscription */}
          <button className="bg-green-800 hover:bg-green-900 text-white px-5 py-3 rounded-xl font-semibold">
            Créer un compte
          </button>
        </div>
      </nav>
    </header>
  );
}

// export default permet d'importer Navbar dans un autre fichier.
export default Navbar;
