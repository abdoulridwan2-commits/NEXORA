/*
  Navbar est le composant qui affiche
  la barre de navigation de NEXORA.
*/

function Navbar() {
  // return indique les éléments à afficher.
  return (
    // En-tête de la page.
    <header className="bg-white border-b border-gray-100">
      {/* Conteneur de navigation. */}
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo NEXORA. */}
        <div className="flex items-center gap-2">
          {/* Carré vert contenant la lettre N. */}
          <div className="w-10 h-10 bg-green-800 rounded-xl flex items-center justify-center">
            <span className="text-white text-xl font-bold">N</span>
          </div>

          {/* Nom de la plateforme. */}
          <span className="text-2xl font-bold text-green-900">NEXORA</span>
        </div>

        {/* Liens du menu. */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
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

        {/* Boutons de connexion et d'inscription. */}
        <div className="flex items-center gap-3">
          <button className="hidden sm:block text-green-900 font-semibold">
            Connexion
          </button>

          <button className="bg-green-800 hover:bg-green-900 text-white px-5 py-3 rounded-xl font-semibold">
            Créer un compte
          </button>
        </div>
      </nav>
    </header>
  );
}

// Exporte Navbar pour permettre son utilisation dans App.jsx.
export default Navbar;
