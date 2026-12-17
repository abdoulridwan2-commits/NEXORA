import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardList,
  BriefcaseBusiness,
  UserRound,
  Target,
  Lightbulb,
  Wallet,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";

// Clé utilisée pour retrouver les réponses dans le navigateur.
const STORAGE_KEY = "nexora_diagnostic";

const steps = [
  { title: "Situation professionnelle", icon: BriefcaseBusiness },
  { title: "Votre profil", icon: UserRound },
  { title: "Votre situation financière", icon: Wallet },
  { title: "Vos objectifs", icon: Target },
  { title: "Votre expérience", icon: Lightbulb },
];

const initialAnswers = {
  status: "",
  sector: "",
  ageRange: "",
  income: "",
  savings: "",
  goals: [],
  experience: "",
};

// Récupère les données sauvegardées dans le navigateur.
const getSavedDiagnostic = () => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
      return null;
    }

    const parsedData = JSON.parse(savedData);

    return {
      answers: {
        ...initialAnswers,
        ...parsedData.answers,
        goals: Array.isArray(parsedData.answers?.goals)
          ? parsedData.answers.goals
          : [],
      },
      currentStep: Number.isInteger(parsedData.currentStep)
        ? Math.min(Math.max(parsedData.currentStep, 0), steps.length - 1)
        : 0,
      completed: parsedData.completed === true,
    };
  } catch (error) {
    console.error("Impossible de récupérer le diagnostic :", error);
    return null;
  }
};

function Diagnostic() {
  // Initialise le formulaire avec les anciennes réponses si elles existent.
  const [savedData] = useState(getSavedDiagnostic);

  const [currentStep, setCurrentStep] = useState(
    () => savedData?.currentStep ?? 0,
  );

  const [answers, setAnswers] = useState(
    () => savedData?.answers ?? initialAnswers,
  );

  const [completed, setCompleted] = useState(
    () => savedData?.completed ?? false,
  );

  // Sauvegarde automatiquement les changements.
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          answers,
          currentStep,
          completed,
        }),
      );
    } catch (error) {
      console.error("Impossible de sauvegarder le diagnostic :", error);
    }
  }, [answers, currentStep, completed]);

  const progress = ((currentStep + 1) / steps.length) * 100;

  // Met à jour une réponse sans effacer les autres.
  const updateAnswer = (field, value) => {
    setAnswers((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Permet de sélectionner plusieurs objectifs.
  const toggleGoal = (goal) => {
    setAnswers((previous) => ({
      ...previous,
      goals: previous.goals.includes(goal)
        ? previous.goals.filter((item) => item !== goal)
        : [...previous.goals, goal],
    }));
  };

  // Vérifie que les informations essentielles sont renseignées.
  const canContinue = () => {
    if (currentStep === 0) return answers.status !== "";
    if (currentStep === 1) return answers.ageRange !== "";
    if (currentStep === 2) return true;
    if (currentStep === 3) return answers.goals.length > 0;
    if (currentStep === 4) return answers.experience !== "";

    return true;
  };

  const nextStep = () => {
    if (!canContinue()) return;

    if (currentStep < steps.length - 1) {
      setCurrentStep((step) => step + 1);
    } else {
      setCompleted(true);
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep((step) => step - 1);
    }
  };

  // Recommence le diagnostic avec un formulaire vide.
  const restartDiagnostic = () => {
    setAnswers(initialAnswers);
    setCurrentStep(0);
    setCompleted(false);
  };

  const Option = ({ selected, onClick, children }) => (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition ${
        selected
          ? "border-green-700 bg-green-50 text-green-900"
          : "border-gray-200 bg-white text-gray-700 hover:border-green-400"
      }`}
    >
      <span className="text-sm font-medium">{children}</span>

      {selected && (
        <CheckCircle2 size={19} className="shrink-0 text-green-700" />
      )}
    </button>
  );

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#183b2b]">
                Quelle est votre situation professionnelle ?
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Cette information nous aide à mieux comprendre votre parcours.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Option
                selected={answers.status === "Fonctionnaire actif"}
                onClick={() => updateAnswer("status", "Fonctionnaire actif")}
              >
                Fonctionnaire actif
              </Option>

              <Option
                selected={answers.status === "Fonctionnaire retraité"}
                onClick={() => updateAnswer("status", "Fonctionnaire retraité")}
              >
                Fonctionnaire retraité
              </Option>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Votre secteur d'activité (facultatif)
              </label>

              <select
                value={answers.sector}
                onChange={(e) => updateAnswer("sector", e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm outline-none focus:border-green-700"
              >
                <option value="">Sélectionner un secteur</option>
                <option>Éducation</option>
                <option>Santé</option>
                <option>Administration générale</option>
                <option>Agriculture</option>
                <option>Finances</option>
                <option>Sécurité</option>
                <option>Autre</option>
              </select>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#183b2b]">
                Parlez-nous un peu de votre profil
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Choisissez votre tranche d'âge.
              </p>
            </div>

            <div className="space-y-3">
              {[
                "Moins de 30 ans",
                "30 à 39 ans",
                "40 à 49 ans",
                "50 à 59 ans",
                "60 ans et plus",
              ].map((age) => (
                <Option
                  key={age}
                  selected={answers.ageRange === age}
                  onClick={() => updateAnswer("ageRange", age)}
                >
                  {age}
                </Option>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#183b2b]">
                Quelle est votre situation financière ?
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Ces informations sont facultatives. Elles permettront d'orienter
                les pistes de projets selon vos possibilités.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Votre revenu mensuel approximatif
              </label>

              <select
                value={answers.income}
                onChange={(e) => updateAnswer("income", e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm outline-none focus:border-green-700"
              >
                <option value="">Je préfère ne pas répondre</option>
                <option>Moins de 100 000 FCFA</option>
                <option>100 000 à 200 000 FCFA</option>
                <option>200 000 à 300 000 FCFA</option>
                <option>300 000 à 500 000 FCFA</option>
                <option>Plus de 500 000 FCFA</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Disposez-vous d'une épargne pour un projet ?
              </label>

              <div className="space-y-3">
                {["Oui", "Non", "Je préfère ne pas répondre"].map((value) => (
                  <Option
                    key={value}
                    selected={answers.savings === value}
                    onClick={() => updateAnswer("savings", value)}
                  >
                    {value}
                  </Option>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#183b2b]">
                Quels sont vos objectifs ?
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Vous pouvez sélectionner plusieurs réponses.
              </p>
            </div>

            <div className="space-y-3">
              {[
                "Préparer financièrement ma retraite",
                "Créer une entreprise",
                "Développer une activité existante",
                "Investir dans l'agriculture",
                "Diversifier mes sources de revenus",
                "Trouver un accompagnement professionnel",
              ].map((goal) => (
                <Option
                  key={goal}
                  selected={answers.goals.includes(goal)}
                  onClick={() => toggleGoal(goal)}
                >
                  {goal}
                </Option>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#183b2b]">
                Quel est votre niveau d'expérience entrepreneuriale ?
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Il n'est pas nécessaire d'avoir déjà créé une entreprise.
              </p>
            </div>

            <div className="space-y-3">
              {[
                "Je débute et je découvre l'entrepreneuriat",
                "J'ai une idée de projet",
                "J'ai déjà lancé une activité",
                "Je possède une entreprise à développer",
              ].map((experience) => (
                <Option
                  key={experience}
                  selected={answers.experience === experience}
                  onClick={() => updateAnswer("experience", experience)}
                >
                  {experience}
                </Option>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // Affichage du récapitulatif final.
  if (completed) {
    return (
      <div className="min-h-screen bg-[#f5f7f5] px-4 py-12">
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
            <Check size={32} />
          </div>

          <h1 className="mt-5 text-center text-2xl font-bold text-[#183b2b]">
            Votre diagnostic est terminé !
          </h1>

          <p className="mt-3 text-center text-sm leading-6 text-gray-500">
            Merci d'avoir renseigné votre profil. Voici le récapitulatif de vos
            réponses.
          </p>

          <div className="mt-8 space-y-4 rounded-xl bg-[#f5f8f5] p-5">
            <div>
              <p className="text-xs text-gray-500">Situation professionnelle</p>
              <p className="mt-1 font-semibold text-[#183b2b]">
                {answers.status}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Secteur</p>
              <p className="mt-1 font-semibold text-[#183b2b]">
                {answers.sector || "Non renseigné"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Tranche d'âge</p>
              <p className="mt-1 font-semibold text-[#183b2b]">
                {answers.ageRange}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Revenu mensuel</p>
              <p className="mt-1 font-semibold text-[#183b2b]">
                {answers.income || "Non renseigné"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Épargne</p>
              <p className="mt-1 font-semibold text-[#183b2b]">
                {answers.savings || "Non renseigné"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Vos objectifs</p>
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-[#183b2b]">
                {answers.goals.map((goal) => (
                  <li key={goal}>{goal}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs text-gray-500">Expérience</p>
              <p className="mt-1 font-semibold text-[#183b2b]">
                {answers.experience}
              </p>
            </div>
          </div>

          <p className="mt-5 text-xs leading-5 text-gray-400">
            Vos réponses sont conservées dans le navigateur de cet appareil.
            L'analyse personnalisée et l'enregistrement sur le serveur seront
            intégrés ultérieurement.
          </p>

          <button
            type="button"
            onClick={restartDiagnostic}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-green-800 px-5 py-3 font-semibold text-green-800 transition hover:bg-green-50"
          >
            <RotateCcw size={18} />
            Recommencer le diagnostic
          </button>

          <Link
            to="/dashboard"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-green-800 px-5 py-3 font-semibold text-white transition hover:bg-green-900"
          >
            Retour au tableau de bord
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  const CurrentIcon = steps[currentStep].icon;

  return (
    <div className="min-h-screen bg-[#f5f7f5] px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-green-800"
        >
          <ArrowLeft size={17} />
          Retour au tableau de bord
        </Link>

        <div className="mt-8 rounded-2xl bg-white p-5 shadow-sm sm:p-9">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-800">
              <ClipboardList size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#183b2b] sm:text-2xl">
                Mon diagnostic NEXORA
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Apprenons à mieux connaître votre situation.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex justify-between text-xs font-medium text-gray-500">
              <span>
                Étape {currentStep + 1} sur {steps.length}
              </span>
              <span>{Math.round(progress)} %</span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-green-700 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="mt-7 flex items-center gap-3 rounded-xl bg-[#f5f8f5] p-4">
            <CurrentIcon className="text-green-800" size={22} />
            <span className="text-sm font-semibold text-[#183b2b]">
              {steps[currentStep].title}
            </span>
          </div>

          <div className="mt-8 min-h-[350px]">{renderStep()}</div>

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-gray-100 pt-6">
            <button
              type="button"
              onClick={previousStep}
              disabled={currentStep === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft size={17} />
              Précédent
            </button>

            <button
              type="button"
              onClick={nextStep}
              disabled={!canContinue()}
              className="inline-flex items-center gap-2 rounded-xl bg-green-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {currentStep === steps.length - 1 ? "Terminer" : "Continuer"}
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-gray-400">
          Vos réponses servent à préparer une orientation adaptée à votre
          profil.
        </p>
      </div>
    </div>
  );
}

export default Diagnostic;
