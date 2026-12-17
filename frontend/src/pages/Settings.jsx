import { useEffect, useState } from "react";
import {
  Settings,
  Bell,
  CalendarDays,
  BriefcaseBusiness,
  ShieldCheck,
  Save,
  RotateCcw,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";

const STORAGE_KEY = "nexora_settings";

const defaultSettings = {
  notifications: true,
  appointmentNotifications: true,
  opportunityNotifications: true,
};

function getSavedSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return defaultSettings;

    return {
      ...defaultSettings,
      ...JSON.parse(saved),
    };
  } catch (error) {
    console.error("Erreur de lecture des paramètres :", error);
    return defaultSettings;
  }
}

export default function SettingsPage() {
  const [settings, setSettings] = useState(getSavedSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(false);
  }, [settings]);

  const handleToggle = (name) => {
    setSettings((previous) => ({
      ...previous,
      [name]: !previous[name],
    }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setSaved(true);
    } catch (error) {
      console.error("Erreur de sauvegarde :", error);
      alert("Impossible d'enregistrer les paramètres.");
    }
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultSettings));
    setSaved(true);
  };

  const notificationOptions = [
    {
      name: "notifications",
      title: "Notifications générales",
      description: "Activer ou désactiver les notifications de NEXORA.",
      icon: Bell,
    },
    {
      name: "appointmentNotifications",
      title: "Rendez-vous experts",
      description:
        "Recevoir des alertes concernant vos demandes de rendez-vous.",
      icon: CalendarDays,
    },
    {
      name: "opportunityNotifications",
      title: "Opportunités et actualités",
      description: "Être informé des nouvelles opportunités disponibles.",
      icon: BriefcaseBusiness,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F8F5] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        {/* En-tête */}
        <div className="mb-8">
          <Link
            to="/dashboard"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-green-800"
          >
            <ArrowLeft size={17} />
            Retour au tableau de bord
          </Link>

          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-800">
              <Settings size={27} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                Paramètres
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Gérez les préférences de votre espace NEXORA.
              </p>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <section className="mb-6 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-50 p-3 text-green-700">
                <Bell size={21} />
              </div>

              <div>
                <h2 className="font-bold text-gray-900">
                  Préférences de notification
                </h2>
                <p className="text-sm text-gray-500">
                  Choisissez les notifications que vous souhaitez activer.
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-100 px-5 sm:px-6">
            {notificationOptions.map((option) => {
              const Icon = option.icon;

              return (
                <div
                  key={option.name}
                  className="flex items-center justify-between gap-4 py-5"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1 rounded-lg bg-gray-50 p-2 text-gray-600">
                      <Icon size={19} />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-gray-800">
                        {option.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {option.description}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings[option.name]}
                    aria-label={option.title}
                    onClick={() => handleToggle(option.name)}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                      settings[option.name] ? "bg-green-700" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
                        settings[option.name] ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Confidentialité */}
        <section className="mb-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <ShieldCheck size={22} />
            </div>

            <div>
              <h2 className="font-bold text-gray-900">
                Confidentialité et sécurité
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Vos préférences sont enregistrées dans le stockage local de
                votre navigateur. Cette version de NEXORA ne dispose pas encore
                d'un système de synchronisation avec un serveur.
              </p>

              <p className="mt-3 text-sm text-gray-500">
                Pour le moment, ces réglages ne déclenchent pas encore l'envoi
                réel de notifications.
              </p>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
          >
            <RotateCcw size={17} />
            Réinitialiser
          </button>

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            {saved && (
              <span className="inline-flex items-center justify-center gap-2 text-sm font-medium text-green-700">
                <CheckCircle2 size={18} />
                Paramètres enregistrés
              </span>
            )}

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-800 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-900"
            >
              <Save size={17} />
              Enregistrer les paramètres
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-gray-400">
          NEXORA · Votre avenir commence aujourd'hui.
        </p>
      </div>
    </div>
  );
}
