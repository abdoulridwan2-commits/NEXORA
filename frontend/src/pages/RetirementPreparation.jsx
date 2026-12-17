import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  PiggyBank,
  Target,
  Lightbulb,
  CheckCircle2,
  CalendarDays,
  ClipboardList,
  RotateCcw,
} from "lucide-react";
import { Link } from "react-router-dom";

const PREPARATION_STORAGE_KEY = "nexora_retirement_preparation";
const DIAGNOSTIC_STORAGE_KEY = "nexora_diagnostic";

// Valeurs initiales du formulaire.
const initialFormData = {
  years: "",
  objective: "",
};

// Récupère les réponses précédemment sauvegardées.
const getSavedPreparation = () => {
  try {
    const savedData = localStorage.getItem(PREPARATION_STORAGE_KEY);

    if (!savedData) {
      return initialFormData;
    }

    return {
      ...initialFormData,
      ...JSON.parse(savedData),
    };
  } catch (error) {
    console.error("Erreur de récupération des réponses :", error);
    return initialFormData;
  }
};

// Récupère le diagnostic réalisé par l'utilisateur.
const getSavedDiagnostic = () => {
  try {
    const savedData = localStorage.getItem(DIAGNOSTIC_STORAGE_KEY);

    if (!savedData) {
      return null;
    }

    const diagnostic = JSON.parse(savedData);

    if (!diagnostic || typeof diagnostic !== "object") {
      return null;
    }

    return diagnostic;
  } catch (error) {
    console.error("Erreur de récupération du diagnostic :", error);
    return null;
  }
};

// Transforme les noms techniques des réponses en intitulés lisibles.
const formatLabel = (key) => {
  const labels = {
    status: "Situation professionnelle",
    age: "Tranche d'âge",
    ageRange: "Tranche d'âge",
    finance: "Situation financière",
    goals: "Objectifs",
    experience: "Expérience entrepreneuriale",
    completed: "Diagnostic terminé",
    currentStep: "Étape du diagnostic",
    answers: "Réponses",
  };

  return labels[key] || key;
};

// Rend les réponses lisibles, même lorsqu'elles sont des tableaux ou objets.
const formatValue = (value) => {
  if (typeof value === "boolean") {
    return value ? "Oui" : "Non";
  }

  if (Array.isArray(value)) {
    return value.length > 0 ? value.join(", ") : "Non renseigné";
  }

  if (value && typeof value === "object") {
    return Object.entries(value)
      .map(([key, item]) => `${formatLabel(key)} : ${formatValue(item)}`)
      .join(" • ");
  }

  if (value === null || value === undefined || value === "") {
    return "Non renseigné";
  }

  return String(value);
};

function RetirementPreparation() {
  // Récupère les informations sauvegardées dès l'ouverture de la page.
  const [formData, setFormData] = useState(getSavedPreparation);

  // Indique si le formulaire a déjà été validé.
  const [submitted, setSubmitted] = useState(() => {
    try {
      const savedData = localStorage.getItem(PREPARATION_STORAGE_KEY);
      return savedData ? JSON.parse(savedData).submitted === true : false;
    } catch {
      return false;
    }
  });

  // Récupère les informations du diagnostic.
  const [diagnostic] = useState(getSavedDiagnostic);

  const diagnosticCompleted = diagnostic?.completed === true;

  // Sauvegarde automatiquement les réponses et leur état de validation.
  useEffect(() => {
    try {
      localStorage.setItem(
        PREPARATION_STORAGE_KEY,
        JSON.stringify({
          ...formData,
          submitted,
        }),
      );
    } catch (error) {
      console.error("Erreur de sauvegarde :", error);
    }
  }, [formData, submitted]);

  // Les quatre étapes de préparation à la retraite.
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

  // Met à jour un champ sans modifier les autres réponses.
  const handleChange = (field, value) => {
    setFormData((previousData) => ({
      ...previousData,
      [field]: value,
    }));
  };

  // Vérifie les réponses et valide le formulaire.
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.years || !formData.objective) {
      return;
    }

    setSubmitted(true);
  };

  // Permet de recommencer la saisie.
  const handleEdit = () => {
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[#f5f8f5] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* EN-TÊTE */}
        <Link
          to="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-[#174b35]"
        >
          <ArrowLeft size={18} />
          Retour au tableau de bord
        </Link>

        {/* PRÉSENTATION PRINCIPALE */}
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

        {/* INFORMATIONS DU DIAGNOSTIC */}
        <section className="mb-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e9f2ec] text-[#236747]">
              <ClipboardList size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Mon diagnostic personnel
              </h2>

              <p className="text-sm text-gray-500">
                Les informations de votre diagnostic NEXORA.
              </p>
            </div>
          </div>

          {diagnosticCompleted ? (
            <div>
              <div className="mb-5 flex items-center gap-2 rounded-xl bg-green-50 p-4 text-sm font-medium text-green-800">
                <CheckCircle2 size={19} />
                Votre diagnostic a été terminé.
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {Object.entries(diagnostic.answers || {}).map(
                  ([key, value]) => (
                    <div key={key} className="rounded-xl bg-[#f5f8f5] p-4">
                      <p className="mb-1 text-xs font-semibold text-gray-400">
                        {formatLabel(key)}
                      </p>

                      <p className="text-sm font-medium text-[#183b2b]">
                        {formatValue(value)}
                      </p>
                    </div>
                  ),
                )}
              </div>

              <Link
                to="/diagnostic"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#236747] hover:underline"
              >
                Consulter ou modifier mon diagnostic
                <ArrowRight size={17} />
              </Link>
            </div>
          ) : (
            <div className="rounded-xl bg-orange-50 p-5">
              <p className="text-sm font-semibold text-orange-800">
                Votre diagnostic n'est pas encore terminé.
              </p>

              <p className="mt-2 text-sm leading-6 text-orange-700">
                Complétez votre diagnostic pour mieux définir votre situation et
                vos objectifs.
              </p>

              <Link
                to="/diagnostic"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#174b35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#236747]"
              >
                Faire mon diagnostic
                <ArrowRight size={17} />
              </Link>
            </div>
          )}
        </section>

        {/* LES QUATRE ÉTAPES */}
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

        {/* FORMULAIRE DE PRÉPARATION */}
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

          {submitted ? (
            /* CONFIRMATION APRÈS VALIDATION */
            <div className="rounded-2xl bg-[#e9f2ec] p-6">
              <CheckCircle2 className="mb-3 text-[#236747]" size={32} />

              <h3 className="font-semibold text-[#174b35]">
                Vos réponses ont été sauvegardées !
              </h3>

              <p className="mt-3 text-sm text-gray-600">
                **Votre délai avant la retraite :** {formData.years}
              </p>

              <p className="mt-2 text-sm text-gray-600">
                **Votre objectif principal :** {formData.objective}
              </p>

              <p className="mt-3 text-xs leading-5 text-gray-500">
                Vos réponses sont conservées dans le stockage local de ce
                navigateur. Elles ne sont pas encore envoyées à un serveur.
              </p>

              <button
                type="button"
                onClick={handleEdit}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#236747] hover:underline"
              >
                <RotateCcw size={16} />
                Modifier mes réponses
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* DÉLAI AVANT LA RETRAITE */}
              <div>
                <label
                  htmlFor="years"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Dans combien d'années pensez-vous partir à la retraite ?
                </label>

                <div className="relative">
                  <CalendarDays
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={19}
                  />

                  <select
                    id="years"
                    required
                    value={formData.years}
                    onChange={(event) =>
                      handleChange("years", event.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 text-sm outline-none transition focus:border-[#236747] focus:ring-2 focus:ring-[#236747]/10"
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

              {/* OBJECTIF PRINCIPAL */}
              <div>
                <p className="mb-3 block text-sm font-medium text-gray-700">
                  Quel est votre principal objectif ?
                </p>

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
                      aria-pressed={formData.objective === item}
                      onClick={() => handleChange("objective", item)}
                      className={`rounded-xl border p-4 text-left text-sm transition ${
                        formData.objective === item
                          ? "border-[#236747] bg-[#e9f2ec] font-semibold text-[#174b35]"
                          : "border-gray-200 text-gray-600 hover:border-[#236747]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* VALIDATION */}
              <button
                type="submit"
                disabled={!formData.years || !formData.objective}
                className="inline-flex items-center gap-2 rounded-xl bg-[#174b35] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#236747] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Valider mes réponses
                <ArrowRight size={18} />
              </button>
            </form>
          )}
        </section>

        {/* PIED DE PAGE */}
        <footer className="py-8 text-center text-xs text-gray-400">
          © 2026 NEXORA. Tous droits réservés.
          <p className="mt-1">Entreprendre. Préparer. Développer.</p>
        </footer>
      </div>
    </div>
  );
}

export default RetirementPreparation;
