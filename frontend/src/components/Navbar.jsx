/*
  Navbar affiche la barre de navigation principale de NEXORA.
  Il permet aux visiteurs d'accéder aux différentes sections
  et aux pages de connexion et d'inscription.
*/

// Importation des icônes depuis Lucide React.
import { Menu, X, ArrowRight } from "lucide-react";

// useState permet de gérer l'ouverture du menu mobile.
import { useState } from "react";

// Link permet de naviguer entre les pages React sans rechargement.
import { Link } from "react-router-dom";

function Navbar() {
  // État qui indique si le menu mobile est ouvert.
  const [menuOpen, setMenuOpen] = useState(false);

  // Liens vers les différentes sections de la page d'accueil.
  const navLinks = [
    { label: "Accueil", href: "#accueil" },
    { label: "Nos services", href: "#services" },
    { label: "Opportunités", href: "#opportunites" },
    { label: "À propos", href: "#approach" },
  ];

  // Ferme le menu mobile après la sélection d'un lien.
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-xl">
      {/* Conteneur principal de la navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
        {/* Logo et nom de la plateforme */}
        <a
          href="#accueil"
          onClick={closeMenu}
          className="group flex items-center gap-3"
          aria-label="NEXORA - Accueil"
        >
          {/* Symbole N avec dégradé vert */}
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-green-700 to-green-950 shadow-lg shadow-green-900/20 transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-green-800/40">
            <span className="text-2xl font-extrabold text-white">N</span>
          </div>

          {/* Nom de la marque */}
          <span className="text-2xl font-extrabold tracking-tight text-green-950">
            NEXORA
          </span>
        </a>

        {/* Navigation visible sur ordinateur */}
        <div className="hidden items-center gap-8 text-sm font-semibold lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-gray-600 transition-colors duration-300 hover:text-green-800 after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-0 after:bg-green-700 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Boutons de connexion et d'inscription sur ordinateur */}
        <div className="hidden items-center gap-3 sm:flex">
          {/* Accès à la page de connexion */}
          <Link
            to="/login"
            className="rounded-xl px-5 py-3 font-semibold text-green-900 transition duration-300 hover:bg-green-50"
          >
            Connexion
          </Link>

          {/* Accès à la page d'inscription */}
          <Link
            to="/register"
            className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-green-800 to-green-950 px-5 py-3 font-semibold text-white shadow-lg shadow-green-900/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-green-800/30"
          >
            {/* Effet lumineux au survol */}
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>

            <span className="relative">Créer un compte</span>

            <ArrowRight
              size={18}
              className="relative transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Bouton d'ouverture et de fermeture du menu mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="rounded-xl p-2 text-green-950 transition hover:bg-green-50 lg:hidden"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Menu déroulant pour les téléphones et petites tablettes */}
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-5 py-6 shadow-lg lg:hidden sm:px-6">
          {/* Liens vers les sections de la page */}
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 font-semibold text-gray-700 transition hover:bg-green-50 hover:text-green-800"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Séparation entre navigation et boutons */}
          <div className="mt-5 flex flex-col gap-3 border-t border-gray-100 pt-5">
            {/* Connexion sur mobile */}
            <Link
              to="/login"
              onClick={closeMenu}
              className="rounded-xl border border-green-100 py-3 text-center font-semibold text-green-900 transition hover:bg-green-50"
            >
              Connexion
            </Link>

            {/* Inscription sur mobile */}
            <Link
              to="/register"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-800 to-green-950 py-3 font-semibold text-white shadow-md shadow-green-900/20 transition hover:shadow-lg"
            >
              Créer un compte
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

// Exportation du composant pour son utilisation dans App.jsx.
export default Navbar;
