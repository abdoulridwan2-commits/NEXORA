/*
  SERVICES est un composant React.
  Il présente les trois principaux domaines d'accompagnement de NEXORA.
*/

// Link permet de naviguer vers les pages de l'application sans recharger le site.
// Les icônes viennent de la bibliothèque lucide-react.
import { Link } from "react-router-dom";
import {
  CalendarClock,
  Lightbulb,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

function Services() {
  return (
    // Section principale : id="services" permet à la Navbar d'y accéder.
    <section
      id="services"
      className="relative overflow-hidden bg-[#F5F8F5] py-24"
    >
      {/* Décoration d'arrière-plan pour donner de la profondeur à la section. */}
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-green-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* INTRODUCTION DE LA SECTION */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-800">
            Nos domaines d'accompagnement
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight text-green-950 md:text-4xl lg:text-5xl">
            Construisez votre avenir
            <span className="block text-green-700">avec NEXORA</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
            Que vous prépariez votre retraite ou souhaitiez entreprendre, nous
            vous accompagnons pour transformer vos ambitions en projets
            concrets.
          </p>
        </div>

        {/* GRILLE DES TROIS SERVICES */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* SERVICE 1 : PRÉPARATION À LA RETRAITE */}
          <article className="group flex flex-col rounded-3xl border border-gray-200/80 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl">
            {/* Icône du service. */}
            <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-800 transition-colors duration-300 group-hover:bg-green-800 group-hover:text-white">
              <CalendarClock size={30} strokeWidth={1.8} />
            </div>

            <span className="mb-3 text-xs font-bold uppercase tracking-wider text-green-700">
              Anticiper
            </span>

            <h3 className="mb-4 text-xl font-bold text-green-950">
              Préparer sa retraite
            </h3>

            <p className="mb-7 flex-grow leading-7 text-gray-600">
              Anticipez votre transition vers la retraite, évaluez vos besoins
              et explorez les possibilités pour construire une nouvelle étape de
              vie plus sereine.
            </p>

            {/* Points clés du service. */}
            <ul className="mb-8 space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={17} className="shrink-0 text-green-700" />
                Diagnostic de préparation
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={17} className="shrink-0 text-green-700" />
                Identification de vos besoins
              </li>
            </ul>

            {/* Lien vers la page de préparation à la retraite. */}
            <Link
              to="/retirement-preparation"
              className="inline-flex items-center gap-2 font-bold text-green-800 transition-all hover:gap-4 hover:text-green-600"
            >
              En savoir plus
              <ArrowRight size={18} />
            </Link>
          </article>

          {/* SERVICE 2 : CRÉATION D'ENTREPRISE */}
          <article className="group flex flex-col rounded-3xl border border-gray-200/80 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl">
            <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-800 transition-colors duration-300 group-hover:bg-green-800 group-hover:text-white">
              <Lightbulb size={30} strokeWidth={1.8} />
            </div>

            <span className="mb-3 text-xs font-bold uppercase tracking-wider text-green-700">
              Entreprendre
            </span>

            <h3 className="mb-4 text-xl font-bold text-green-950">
              Créer son entreprise
            </h3>

            <p className="mb-7 flex-grow leading-7 text-gray-600">
              Transformez vos idées en projets concrets, identifiez les
              opportunités et structurez progressivement votre projet
              entrepreneurial.
            </p>

            <ul className="mb-8 space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={17} className="shrink-0 text-green-700" />
                Exploration des opportunités
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={17} className="shrink-0 text-green-700" />
                Construction du business plan
              </li>
            </ul>

            {/* Le lien conduit à la page des opportunités. */}
            <Link
              to="/opportunities"
              className="inline-flex items-center gap-2 font-bold text-green-800 transition-all hover:gap-4 hover:text-green-600"
            >
              En savoir plus
              <ArrowRight size={18} />
            </Link>
          </article>

          {/* SERVICE 3 : DÉVELOPPEMENT DE PROJETS */}
          <article className="group flex flex-col rounded-3xl border border-gray-200/80 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl">
            <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-800 transition-colors duration-300 group-hover:bg-green-800 group-hover:text-white">
              <TrendingUp size={30} strokeWidth={1.8} />
            </div>

            <span className="mb-3 text-xs font-bold uppercase tracking-wider text-green-700">
              Développer
            </span>

            <h3 className="mb-4 text-xl font-bold text-green-950">
              Développer son projet
            </h3>

            <p className="mb-7 flex-grow leading-7 text-gray-600">
              Faites évoluer vos initiatives grâce à un accompagnement
              structuré, des conseils adaptés et une mise en relation avec des
              experts.
            </p>

            <ul className="mb-8 space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={17} className="shrink-0 text-green-700" />
                Suivi de vos projets
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={17} className="shrink-0 text-green-700" />
                Accompagnement personnalisé
              </li>
            </ul>

            {/* Lien vers l'espace de gestion des projets. */}
            <Link
              to="/my-projects"
              className="inline-flex items-center gap-2 font-bold text-green-800 transition-all hover:gap-4 hover:text-green-600"
            >
              En savoir plus
              <ArrowRight size={18} />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

// Permet d'importer Services dans App.jsx.
export default Services;
