import {
  UserPlus,
  ClipboardCheck,
  Lightbulb,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

// Les quatre étapes du parcours utilisateur sur NEXORA.
const steps = [
  {
    number: "01",
    title: "Créez votre compte",
    description:
      "Inscrivez-vous sur NEXORA et renseignez les informations essentielles de votre profil.",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "Évaluez votre situation",
    description:
      "Faites le point sur votre expérience, vos besoins, vos compétences et vos ambitions.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Construisez votre projet",
    description:
      "Explorez des opportunités et bénéficiez de l'accompagnement de l'intelligence artificielle et d'experts.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Suivez votre évolution",
    description:
      "Organisez vos actions et suivez progressivement l'avancement de votre projet ou de votre préparation à la retraite.",
    icon: TrendingUp,
  },
];

function HowItWorks() {
  return (
    // Section expliquant le fonctionnement de NEXORA.
    <section id="fonctionnement" className="bg-[#F5F8F5] py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* En-tête de la section */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="font-semibold uppercase tracking-wider text-green-700">
            Votre parcours avec NEXORA
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            De votre ambition à la réalisation de votre projet
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            Un parcours simple et progressif pour préparer votre avenir,
            développer vos idées et concrétiser vos ambitions.
          </p>
        </div>

        {/* Présentation des quatre étapes */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            // Récupération de l'icône associée à chaque étape.
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="relative rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Numéro de l'étape */}
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-3xl font-bold text-green-700">
                    {step.number}
                  </span>

                  {/* Icône de l'étape */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
                    <Icon size={25} />
                  </div>
                </div>

                {/* Titre et description */}
                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  {step.title}
                </h3>

                <p className="text-sm leading-7 text-gray-600">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Invitation à découvrir la plateforme */}
        <div className="mt-12 text-center">
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"
          >
            Découvrir nos services
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

// Exportation pour permettre son utilisation dans App.jsx.
export default HowItWorks;
