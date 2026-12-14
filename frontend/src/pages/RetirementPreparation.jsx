import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  PiggyBank,
  Target,
  Lightbulb,
  CheckCircle2,
  CalendarDays,
} from "lucide-react";
import { Link } from "react-router-dom";

function RetirementPreparation() {
  // Stocke l'objectif choisi par le fonctionnaire.
  const [objective, setObjective] = useState("");

  // Stocke le nombre d'années restantes avant la retraite.
  const [years, setYears] = useState("");

  // Stocke les informations saisies après validation du formulaire.
  const [submitted, setSubmitted] = useState(false);

  // Les étapes essentielles de préparation à la retraite.
  const steps = [
    {
      number: "01",
      title: "Faire le bilan de sa situation",
      description:
        "Évaluer sa situation professionnelle, financière et personnelle.",
      icon: BriefcaseBusiness,
    },
    {
      number: "02",
      title: "Définir ses objectifs",
      description:
        "Identifier ses ambitions et les activités à développer après la retraite.",
      icon: Target,
    },
    {
      number: "03",
      title: "Préparer ses ressources",
      description:
        "Réfléchir à ses revenus futurs et aux possibilités d'investissement.",
      icon: PiggyBank,
    },
    {
      number: "04",
      title: "Construire son projet",
      description: "Transformer ses idées en un projet concret et réalisable.",
      icon: Lightbulb,
    },
  ];

  // Empêche le rechargement de la page et affiche une confirmation.
  // Les données ne sont pas encore enregistrées dans une base de données.
  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#f5f8f5] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* En-tête et bouton de retour au Dashboard */}
        <Link
          to="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#174b35]"
        >
          <ArrowLeft size={18} />
          Retour au tableau de bord
        </Link>

        {/* Présentation principale de la préparation à la retraite */}
        <section className="mb-10 rounded-3xl bg-gradient-to-r from-[#123d2b] to-[#236747] p-7 text-white sm:p-10">
          <span className="mb-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm">
            Votre avenir se prépare aujourd'hui
          </span>

          <h1 className="mb-4 max-w-2xl text-3xl font-bold sm:text-4xl">
            Préparez sereinement votre vie après le service.
          </h1>

          <p className="max-w-2xl text-sm leading-7 text-green-50 sm:text-base">
            Anticipez votre retraite, explorez de nouvelles possibilités et
            construisez un projet qui correspond à vos ambitions. NEXORA vous
            accompagne à chaque étape.
          </p>
        </section>

        {/* Présentation des quatre étapes de préparation */}
        <section className="mb-12">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#2d8056]">
              Votre parcours
            </p>

            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              Les étapes de votre préparation
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Une démarche progressive pour mieux préparer votre avenir.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {steps.map((step) => {
              // Récupère l'icône correspondant à chaque étape.
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e9f2ec] text-[#236747]">
                      <Icon size={23} />
                    </div>

                    <span className="text-2xl font-bold text-gray-200">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mb-2 text-lg font-semibold text-gray-900">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-6 text-gray-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Formulaire de définition des objectifs personnels */}
        <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-7">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#2d8056]">
              Première étape
            </p>

            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              Parlons de votre projet d'avenir
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Quelques informations nous aideront à mieux comprendre vos besoins
              et vos ambitions.
            </p>
          </div>

          {/* Affiche un message après la validation du formulaire */}
          {submitted ? (
            <div className="rounded-2xl bg-[#e9f2ec] p-6">
              <CheckCircle2 className="mb-3 text-[#236747]" size={32} />

              <h3 className="font-semibold text-[#174b35]">
                Vos réponses ont été prises en compte !
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Cette démonstration ne sauvegarde pas encore vos réponses. Nous
                connecterons ce formulaire à la base de données plus tard.
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 text-sm font-semibold text-[#236747] hover:underline"
              >
                Modifier mes réponses
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Champ permettant de préciser le temps restant avant la retraite */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Dans combien d'années pensez-vous partir à la retraite ?
                </label>

                <div className="relative">
                  <CalendarDays
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={19}
                  />

                  <select
                    required
                    value={years}
                    onChange={(event) => setYears(event.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 text-sm outline-none focus:border-[#236747]"
                  >
                    <option value="">Sélectionnez une réponse</option>
                    <option value="Moins de 5 ans">Moins de 5 ans</option>
                    <option value="Entre 5 et 10 ans">Entre 5 et 10 ans</option>
                    <option value="Entre 10 et 20 ans">
                      Entre 10 et 20 ans
                    </option>
                    <option value="Plus de 20 ans">Plus de 20 ans</option>
                    <option value="Déjà à la retraite">
                      Je suis déjà à la retraite
                    </option>
                  </select>
                </div>
              </div>

              {/* Champ permettant de choisir son principal objectif */}
              <div>
                <label className="mb-3 block text-sm font-medium text-gray-700">
                  Quel est votre principal objectif ?
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "Créer une entreprise",
                    "Investir dans l'agriculture",
                    "Développer une activité existante",
                    "Préparer mes revenus futurs",
                    "Explorer plusieurs possibilités",
                  ].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setObjective(item)}
                      className={`rounded-xl border p-4 text-left text-sm transition ${
                        objective === item
                          ? "border-[#236747] bg-[#e9f2ec] font-semibold text-[#174b35]"
                          : "border-gray-200 text-gray-600 hover:border-[#236747]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Le bouton reste désactivé tant que les deux réponses ne sont pas données */}
              <button
                type="submit"
                disabled={!years || !objective}
                className="inline-flex items-center gap-2 rounded-xl bg-[#174b35] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#236747] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Valider mes réponses
                <ArrowRight size={18} />
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

export default RetirementPreparation;
