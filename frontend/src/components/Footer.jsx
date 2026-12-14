/*
  FOOTER représente le pied de page de NEXORA.
  Il regroupe les informations essentielles et les liens utiles
  pour permettre aux visiteurs de naviguer facilement.
*/

import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, ArrowRight } from "lucide-react";

function Footer() {
  // Récupère automatiquement l'année actuelle pour le copyright.
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-green-950 text-white">
      {/* PARTIE PRINCIPALE DU FOOTER */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* COLONNE 1 : IDENTITÉ DE NEXORA */}
          <div className="lg:col-span-1">
            {/* Logo et nom de la plateforme. */}
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-green-400 to-green-600 text-2xl font-extrabold text-white shadow-lg">
                N
              </span>

              <span className="text-2xl font-extrabold tracking-wide">
                NEXORA
              </span>
            </Link>

            {/* Présentation de la plateforme. */}
            <p className="mt-6 max-w-xs text-sm leading-7 text-green-100/70">
              Une plateforme pour accompagner les fonctionnaires actifs et
              retraités dans la préparation de leur avenir et le développement
              de leurs projets entrepreneuriaux.
            </p>

            <p className="mt-5 text-sm font-semibold text-green-300">
              Entreprendre. Préparer. Développer.
            </p>
          </div>

          {/* COLONNE 2 : NAVIGATION */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
              Navigation
            </h3>

            <ul className="space-y-4 text-sm text-green-100/70">
              <li>
                <a
                  href="/#accueil"
                  className="transition-colors hover:text-green-300"
                >
                  Accueil
                </a>
              </li>

              <li>
                <a
                  href="/#services"
                  className="transition-colors hover:text-green-300"
                >
                  Nos services
                </a>
              </li>

              <li>
                <a
                  href="/#fonctionnement"
                  className="transition-colors hover:text-green-300"
                >
                  Comment ça marche
                </a>
              </li>

              <li>
                <a
                  href="/#approach"
                  className="transition-colors hover:text-green-300"
                >
                  Notre approche
                </a>
              </li>
            </ul>
          </div>

          {/* COLONNE 3 : NOS SERVICES */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
              Nos services
            </h3>

            <ul className="space-y-4 text-sm text-green-100/70">
              <li>
                <Link
                  to="/retirement-preparation"
                  className="transition-colors hover:text-green-300"
                >
                  Préparer sa retraite
                </Link>
              </li>

              <li>
                <Link
                  to="/opportunities"
                  className="transition-colors hover:text-green-300"
                >
                  Explorer les opportunités
                </Link>
              </li>

              <li>
                <Link
                  to="/my-projects"
                  className="transition-colors hover:text-green-300"
                >
                  Développer son projet
                </Link>
              </li>

              <li>
                <Link
                  to="/assistant"
                  className="transition-colors hover:text-green-300"
                >
                  Assistant IA
                </Link>
              </li>
            </ul>
          </div>

          {/* COLONNE 4 : CONTACT ET COMPTE */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
              Rejoignez NEXORA
            </h3>

            <p className="mb-6 text-sm leading-7 text-green-100/70">
              Faites le premier pas vers la préparation de votre avenir et la
              concrétisation de vos ambitions.
            </p>

            {/* Bouton d'inscription. */}
            <Link
              to="/register"
              className="group inline-flex items-center gap-3 rounded-xl bg-green-500 px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-green-400"
            >
              Créer un compte
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            {/* Bouton de connexion. */}
            <div className="mt-5">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-sm font-semibold text-green-200 transition-colors hover:text-white"
              >
                Déjà membre ? Se connecter
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* LIGNE DE SÉPARATION */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-7 text-center md:flex-row md:text-left">
          {/* Copyright dynamique. */}
          <p className="text-xs text-green-100/60">
            © {currentYear} NEXORA. Tous droits réservés.
          </p>

          {/* Liens complémentaires. */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-green-100/60">
            <Link to="/" className="transition-colors hover:text-green-300">
              Accueil
            </Link>

            <Link
              to="/register"
              className="transition-colors hover:text-green-300"
            >
              Inscription
            </Link>

            <Link
              to="/login"
              className="transition-colors hover:text-green-300"
            >
              Connexion
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Permet d'utiliser Footer dans App.jsx.
export default Footer;
