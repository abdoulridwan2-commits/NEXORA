import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  FolderKanban,
  Settings,
  Bell,
  Menu,
  X,
  Save,
  Globe,
  ShieldCheck,
  Mail,
  Wrench,
  Building2,
  Lock,
} from "lucide-react";

export default function AdminSettings() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  // Informations générales de la plateforme.
  const [platform, setPlatform] = useState({
    name: "NEXORA",
    slogan: "Votre avenir commence aujourd'hui.",
    description:
      "Une plateforme pour accompagner les fonctionnaires dans leurs projets entrepreneuriaux et leur préparation à la retraite.",
  });

  // Paramètres des comptes.
  const [accounts, setAccounts] = useState({
    registration: true,
    expertApproval: true,
    emailVerification: true,
  });

  // Préférences de notification.
  const [notifications, setNotifications] = useState({
    newUsers: true,
    newProjects: true,
    newAppointments: false,
  });

  // Paramètres de sécurité.
  const [security, setSecurity] = useState({
    strongPassword: true,
    twoFactor: false,
  });

  // Mode maintenance.
  const [maintenance, setMaintenance] = useState(false);

  // Fonction pour afficher les modifications enregistrées.
  const handleSave = () => {
    setSavedMessage("Les paramètres ont été enregistrés localement.");

    setTimeout(() => {
      setSavedMessage("");
    }, 4000);
  };

  // Composant pour les interrupteurs.
  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 rounded-full transition ${
        checked ? "bg-green-600" : "bg-gray-300"
      }`}
      aria-pressed={checked}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );

  // Composant réutilisable pour chaque option.
  const SettingRow = ({ title, description, checked, onChange }) => (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0">
      <div>
        <p className="font-semibold text-gray-800">{title}</p>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>

      <Toggle checked={checked} onChange={onChange} />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f5f8f5] text-gray-800">
      {/* Fond sombre du menu mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Navigation latérale */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#123c2b] text-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <h1 className="text-2xl font-bold tracking-wide">
            NEXORA<span className="text-green-400">.</span>
          </h1>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
            aria-label="Fermer le menu"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-5 py-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-green-300">
            Administration
          </p>

          <nav className="space-y-2">
            <a
              href="/admin/dashboard"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-green-100 hover:bg-white/10"
            >
              <LayoutDashboard size={19} />
              Tableau de bord
            </a>

            <a
              href="/admin/users"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-green-100 hover:bg-white/10"
            >
              <Users size={19} />
              Utilisateurs
            </a>

            <a
              href="/admin/experts"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-green-100 hover:bg-white/10"
            >
              <UserCheck size={19} />
              Experts
            </a>

            <a
              href="/admin/projects"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-green-100 hover:bg-white/10"
            >
              <FolderKanban size={19} />
              Projets
            </a>

            <a
              href="/admin/settings"
              className="flex items-center gap-3 rounded-xl bg-green-500/20 px-4 py-3 text-sm font-semibold text-white"
            >
              <Settings size={19} />
              Paramètres
            </a>
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 font-bold">
              A
            </div>
            <div>
              <p className="text-sm font-semibold">Administrateur</p>
              <p className="text-xs text-green-200">Espace de gestion</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Contenu principal */}
      <main className="min-h-screen lg:ml-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
              aria-label="Ouvrir le menu"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-xl font-bold text-gray-900">Paramètres</h2>
              <p className="hidden text-sm text-gray-500 sm:block">
                Configurez votre plateforme NEXORA.
              </p>
            </div>
          </div>

          <Bell size={20} className="text-gray-500" />
        </header>

        <div className="p-5 sm:p-8">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-green-700">
              Administration / Paramètres
            </p>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Configuration de NEXORA
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Gérez les principales options de fonctionnement de la plateforme.
            </p>
          </div>

          {savedMessage && (
            <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800">
              {savedMessage}
            </div>
          )}

          <div className="space-y-6">
            {/* Informations générales */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-green-50 p-3 text-green-700">
                  <Globe size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Informations générales
                  </h3>
                  <p className="text-sm text-gray-500">
                    Identité et présentation de la plateforme.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Nom de la plateforme
                  </label>
                  <input
                    value={platform.name}
                    onChange={(e) =>
                      setPlatform({ ...platform, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Slogan
                  </label>
                  <input
                    value={platform.slogan}
                    onChange={(e) =>
                      setPlatform({ ...platform, slogan: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Description
                  </label>
                  <textarea
                    rows="3"
                    value={platform.description}
                    onChange={(e) =>
                      setPlatform({ ...platform, description: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-600"
                  />
                </div>
              </div>
            </section>

            {/* Gestion des comptes */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                  <Building2 size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Gestion des comptes
                  </h3>
                  <p className="text-sm text-gray-500">
                    Contrôlez les inscriptions et validations.
                  </p>
                </div>
              </div>

              <SettingRow
                title="Autoriser les inscriptions"
                description="Permettre aux nouveaux utilisateurs de créer un compte."
                checked={accounts.registration}
                onChange={(value) =>
                  setAccounts({ ...accounts, registration: value })
                }
              />

              <SettingRow
                title="Validation des experts"
                description="Exiger une validation administrative avant l'activation d'un expert."
                checked={accounts.expertApproval}
                onChange={(value) =>
                  setAccounts({ ...accounts, expertApproval: value })
                }
              />

              <SettingRow
                title="Vérification des e-mails"
                description="Demander la confirmation de l'adresse e-mail."
                checked={accounts.emailVerification}
                onChange={(value) =>
                  setAccounts({ ...accounts, emailVerification: value })
                }
              />
            </section>

            {/* Notifications */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-purple-50 p-3 text-purple-700">
                  <Mail size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Notifications</h3>
                  <p className="text-sm text-gray-500">
                    Choisissez les événements à signaler.
                  </p>
                </div>
              </div>

              <SettingRow
                title="Nouveaux utilisateurs"
                description="Recevoir une notification lors d'une nouvelle inscription."
                checked={notifications.newUsers}
                onChange={(value) =>
                  setNotifications({ ...notifications, newUsers: value })
                }
              />

              <SettingRow
                title="Nouveaux projets"
                description="Être informé lorsqu'un projet est soumis."
                checked={notifications.newProjects}
                onChange={(value) =>
                  setNotifications({ ...notifications, newProjects: value })
                }
              />

              <SettingRow
                title="Nouveaux rendez-vous"
                description="Recevoir une alerte lors d'une nouvelle demande."
                checked={notifications.newAppointments}
                onChange={(value) =>
                  setNotifications({
                    ...notifications,
                    newAppointments: value,
                  })
                }
              />
            </section>

            {/* Sécurité */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Sécurité et confidentialité
                  </h3>
                  <p className="text-sm text-gray-500">
                    Préférences de sécurité des comptes.
                  </p>
                </div>
              </div>

              <SettingRow
                title="Mot de passe renforcé"
                description="Recommander des mots de passe complexes."
                checked={security.strongPassword}
                onChange={(value) =>
                  setSecurity({ ...security, strongPassword: value })
                }
              />

              <SettingRow
                title="Authentification à deux facteurs"
                description="Prévoir une seconde étape de vérification."
                checked={security.twoFactor}
                onChange={(value) =>
                  setSecurity({ ...security, twoFactor: value })
                }
              />

              <div className="mt-4 flex items-center gap-2 rounded-xl bg-gray-50 p-4 text-sm text-gray-600">
                <Lock size={18} />
                Ces options sont actuellement des paramètres de démonstration.
              </div>
            </section>

            {/* Maintenance */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-red-50 p-3 text-red-700">
                  <Wrench size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Maintenance</h3>
                  <p className="text-sm text-gray-500">
                    Préparez les opérations de maintenance.
                  </p>
                </div>
              </div>

              <SettingRow
                title="Mode maintenance"
                description="Simuler la mise en maintenance de la plateforme."
                checked={maintenance}
                onChange={setMaintenance}
              />

              {maintenance && (
                <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
                  Le mode maintenance est activé dans cette interface de
                  démonstration. Il ne bloque pas réellement l'accès à NEXORA.
                </p>
              )}
            </section>

            {/* Bouton de sauvegarde */}
            <div className="flex justify-end">
              <button
                onClick={handleSave}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-green-800 sm:w-auto"
              >
                <Save size={19} />
                Enregistrer les paramètres
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
