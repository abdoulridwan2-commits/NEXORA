/*
  APPROACH présente les trois piliers qui différencient NEXORA.
  L'objectif est de montrer comment la plateforme accompagne ses utilisateurs.
*/

import {
  BrainCircuit,
  UsersRound,
  Target,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";

// Les trois piliers de l'approche NEXORA.
// Chaque pilier possède un titre, une description, une icône et des avantages.
const pillars = [
  {
    number: "01",
    label: "La technologie",
    title: "Intelligence artificielle",
    description:
      "Explorez vos possibilités, obtenez des orientations et utilisez des outils intelligents pour structurer vos idées et faire avancer vos projets.",
    icon: BrainCircuit,
    benefits: [
      "Exploration de nouvelles idées",
      "Assistance dans vos démarches",
    ],
  },
  {
    number: "02",
    label: "L'humain",
    title: "Expertise humaine",
    description:
      "Échangez avec des professionnels, des conseillers et des mentors pour bénéficier d'un regard humain et de conseils adaptés.",
    icon: UsersRound,
    benefits: ["Échanges avec des experts", "Conseils et mentorat"],
  },
  {
    number: "03",
    label: "Votre parcours",
    title: "Accompagnement personnalisé",
    description:
      "Avancez à votre rythme en tenant compte de votre expérience, de vos objectifs, de vos ressources et de votre environnement.",
    icon: Target,
    benefits: ["Parcours adapté à vos objectifs", "Suivi de votre progression"],
  },
];

function Approach() {
  return (
    // Section principale de présentation de l'approche NEXORA.
    <section
      id="approach"
      className="relative overflow-hidden bg-[#F5F8F5] py-24"
    >
      {/* Décorations légères en arrière-plan. */}
      <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-green-100/60 blur-3xl" />
      <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-green-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* INTRODUCTION DE LA SECTION */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-800">
            Ce qui nous différencie
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight text-green-950 md:text-4xl lg:text-5xl">
            Un accompagnement
            <span className="block text-green-700">qui va plus loin</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
            Nous associons la puissance de la technologie à la valeur de
            l'expertise humaine pour vous aider à transformer vos ambitions en
            projets concrets.
          </p>
        </div>

        {/* LES TROIS PILIERS DE NEXORA */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => {
            // On récupère l'icône correspondant au pilier.
            const Icon = pillar.icon;

            return (
              <article
                key={pillar.number}
                className="group flex flex-col rounded-3xl border border-gray-200/80 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
              >
                {/* NUMÉRO ET ICÔNE */}
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-4xl font-extrabold text-green-100 transition-colors duration-300 group-hover:text-green-700">
                    {pillar.number}
                  </span>

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-800 transition-all duration-300 group-hover:bg-green-800 group-hover:text-white">
                    <Icon size={30} strokeWidth={1.8} />
                  </div>
                </div>

                {/* PETIT LABEL */}
                <span className="mb-3 text-xs font-bold uppercase tracking-widest text-green-700">
                  {pillar.label}
                </span>

                {/* TITRE DU PILIER */}
                <h3 className="mb-4 text-xl font-bold leading-snug text-green-950">
                  {pillar.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mb-7 flex-grow text-sm leading-7 text-gray-600">
                  {pillar.description}
                </p>

                {/* AVANTAGES DU PILIER */}
                <div className="space-y-3 border-t border-gray-100 pt-6">
                  {pillar.benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-center gap-3 text-sm text-gray-600"
                    >
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-green-700"
                      />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* DÉCORATION EN BAS DE CARTE */}
                <div className="mt-7 h-1 w-10 rounded-full bg-green-200 transition-all duration-300 group-hover:w-20 group-hover:bg-green-700" />
              </article>
            );
          })}
        </div>

        {/* MESSAGE CENTRAL DE SYNTHÈSE */}
        <div className="mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-green-950 via-green-900 to-green-800 p-8 text-white shadow-xl md:p-12">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-green-300">
                L'esprit NEXORA
              </span>

              <h3 className="mt-4 text-2xl font-bold leading-tight md:text-3xl">
                Votre expérience est un capital.
                <span className="block text-green-300">
                  Donnons-lui de nouvelles perspectives.
                </span>
              </h3>

              <p className="mt-4 leading-7 text-green-100/80">
                Que vous soyez en activité ou à la retraite, votre parcours, vos
                compétences et vos idées peuvent ouvrir de nouvelles
                possibilités.
              </p>
            </div>

            {/* Bouton de navigation vers l'inscription. */}
            <Link
              to="/register"
              className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-green-900 transition-all duration-300 hover:-translate-y-1 hover:bg-green-50"
            >
              Rejoindre NEXORA
              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// Exportation du composant pour son utilisation dans App.jsx.
export default Approach;
