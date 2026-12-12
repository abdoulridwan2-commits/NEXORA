/*
  Navbar est le composant qui affiche
  la barre de navigation de NEXORA.
*/

// Importation des icônes nécessaires depuis Lucide React.
import { Menu, X, ArrowRight } from "lucide-react";

// Importation du hook useState pour gérer le menu mobile.
import { useState } from "react";

// Déclaration du composant Navbar.
function Navbar() {
  // Cette variable indique si le menu mobile est ouvert.
  const [menuOpen, setMenuOpen] = useState(false);

  // Liste des liens de navigation de NEXORA.
  const navLinks = [
    { label: "Accueil", href: "#accueil" },
    { label: "Nos services", href: "#services" },
    { label: "Opportunités", href: "#opportunites" },
    { label: "À propos", href: "#approach" },
  ];

  return (
    // En-tête principal de la plateforme.
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      {/* Conteneur de navigation. */}
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO NEXORA. */}
        <a href="#accueil" className="flex items-center gap-3">
          {/* Carré vert contenant la lettre N. */}
          <div className="w-11 h-11 bg-gradient-to-br from-green-700 to-green-950 rounded-xl flex items-center justify-center shadow-lg shadow-green-800/20">
            <span className="text-white text-2xl font-bold">N</span>
          </div>

          {/* Nom de la plateforme. */}
          <span className="text-2xl font-extrabold tracking-tight text-green-950">
            NEXORA
          </span>
        </a>

        {/* LIENS DE NAVIGATION SUR ORDINATEUR. */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-semibold">
          {navLinks.map((link) => (
            // Chaque lien conduit vers une section de la page.
            <a
              key={link.href}
              href={link.href}
              className="relative text-gray-600 hover:text-green-800 transition-colors duration-300 after:absolute after:left-0 after:-bottom-2 after:w-0 after:h-0.5 after:bg-green-700 hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* BOUTONS DE CONNEXION ET D'INSCRIPTION. */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Bouton de connexion. */}
          <button className="px-5 py-3 rounded-xl text-green-900 font-semibold hover:bg-green-50 transition-all duration-300">
            Connexion
          </button>

          {/* Bouton principal avec un effet lumineux discret. */}
          <button className="group flex items-center gap-2 bg-green-800 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-semibold shadow-lg shadow-green-800/20 hover:shadow-green-700/40 hover:-translate-y-0.5 transition-all duration-300">
            Créer un compte
            {/* Petite flèche animée. */}
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </button>
        </div>

        {/* BOUTON DU MENU MOBILE. */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden p-2 rounded-lg text-green-900 hover:bg-green-50 transition-colors"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
        >
          {/* Affiche X si le menu est ouvert, sinon Menu. */}
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* MENU DÉROULANT SUR MOBILE. */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-5 shadow-lg">
          {/* Liens de navigation mobile. */}
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 font-semibold hover:text-green-700 transition-colors"
              >
                {link.label}
              </a>
            ))}

            {/* Boutons mobiles de connexion et d'inscription. */}
            <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
              <button className="text-green-900 font-semibold py-3 rounded-xl hover:bg-green-50">
                Connexion
              </button>

              <button className="bg-green-800 hover:bg-green-700 text-white py-3 rounded-xl font-semibold shadow-md transition-all">
                Créer un compte
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

// Exporte Navbar pour permettre son utilisation dans App.jsx.
export default Navbar;
