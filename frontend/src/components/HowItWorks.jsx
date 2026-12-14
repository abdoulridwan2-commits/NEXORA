import {
  UserPlus,
  ClipboardCheck,
  Lightbulb,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";

// Les quatre étapes du parcours utilisateur sur NEXORA.
// Chaque objet contient le numéro, le titre, la description et l'icône.
const steps = [
  {
    number: "01",
    title: "Créez votre compte",
    description:
      "Inscrivez-vous sur NEXORA et renseignez les informations essentielles de votre profil.",
    icon: UserPlus,
    label: "Inscription",
  },
  {
    number: "02",
    title: "Évaluez votre situation",
    description:
      "Faites le point sur votre expérience, vos besoins, vos compétences et vos ambitions.",
    icon: ClipboardCheck,
    label: "Diagnostic",
  },
  {
    number: "03",
    title: "Construisez votre projet",
    description:
      "Explorez des opportunités et bénéficiez de l'accompagnement de l'IA et d'experts.",
    icon: Lightbulb,
    label: "Accompagnement",
  },
  {
    number: "04",
    title: "Suivez votre évolution",
    description:
      "Organisez vos actions et suivez progressivement l'avancement de votre projet ou de votre préparation à la retraite.",
    icon: TrendingUp,
    label: "Progression",
  },
];

function HowItWorks() {
  return (
    // Section présentant le parcours utilisateur.
    <section
      id="fonctionnement"
      className="relative overflow-hidden bg-white py-24"
    >
      {/* Éléments décoratifs en arrière-plan. */}
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-green-50 blur-3xl" />
      <div className="absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-green-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* EN-TÊTE DE LA SECTION */}
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-800">
            <CheckCircle2 size={15} />
            Votre parcours avec NEXORA
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight text-green-950 md:text-4xl lg:text-5xl">
            De votre ambition à la
            <span className="block text-green-700">
              réalisation de votre projet
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
            Un parcours simple et progressif pour préparer votre avenir,
            développer vos idées et concrétiser vos ambitions avec un
            accompagnement adapté.
          </p>
        </div>

        {/* GRILLE DES QUATRE ÉTAPES */}
        <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Ligne décorative reliant les étapes sur grand écran. */}
          <div className="absolute left-[12%] right-[12%] top-10 hidden h-px bg-green-200 lg:block" />

          {steps.map((step) => {
            // On récupère le composant d'icône correspondant à l'étape.
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="group relative rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
              >
                {/* NUMÉRO ET ICÔNE */}
                <div className="relative z-10 mb-8 flex items-center justify-between">
                  {/* Numéro de l'étape. */}
                  <span className="text-4xl font-extrabold text-green-100 transition-colors duration-300 group-hover:text-green-700">
                    {step.number}
                  </span>

                  {/* Icône avec effet au survol. */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-800 transition-all duration-300 group-hover:bg-green-800 group-hover:text-white">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>
                </div>

                {/* PETIT LABEL */}
                <span className="mb-3 inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-800">
                  {step.label}
                </span>

                {/* TITRE */}
                <h3 className="mb-4 text-xl font-bold leading-snug text-green-950">
                  {step.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-sm leading-7 text-gray-600">
                  {step.description}
                </p>

                {/* Petite décoration en bas de carte. */}
                <div className="mt-7 h-1 w-10 rounded-full bg-green-200 transition-all duration-300 group-hover:w-20 group-hover:bg-green-700" />
              </article>
            );
          })}
        </div>

        {/* APPEL À L'ACTION */}
        <div className="mt-16 text-center">
          <p className="mb-6 text-gray-600">
            Prêt à commencer votre parcours ?
          </p>

          {/* Link permet d'aller vers la section des services. */}
          <Link
            to="/"
            onClick={() => {
              // Après la navigation vers l'accueil, on rejoint la section Services.
              setTimeout(() => {
                document.getElementById("services")?.scrollIntoView({
                  behavior: "smooth",
                });
              }, 100);
            }}
            className="group inline-flex items-center gap-3 rounded-xl bg-green-800 px-7 py-4 font-semibold text-white shadow-lg shadow-green-900/10 transition-all duration-300 hover:-translate-y-1 hover:bg-green-950 hover:shadow-xl"
          >
            Découvrir nos services
            <ArrowRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

// Exportation du composant pour son utilisation dans App.jsx.
export default HowItWorks;
