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
  Activity,
  Search,
  UserPlus,
  CheckCircle,
  XCircle,
  FileText,
  Calendar,
  Shield,
  Clock,
  Filter,
} from "lucide-react";

// Activités fictives pour la démonstration.
// Plus tard, ces données viendront de la base de données.
const initialActivities = [
  {
    id: 1,
    title: "Nouvel utilisateur inscrit",
    description: "Un nouvel utilisateur a créé un compte sur NEXORA.",
    person: "Koffi Mensah",
    category: "Utilisateurs",
    status: "Réussi",
    date: "2026-12-14",
    time: "09:42",
    icon: UserPlus,
    color: "blue",
  },
  {
    id: 2,
    title: "Expert validé",
    description: "La candidature de l'expert a été approuvée.",
    person: "Ama Lawson",
    category: "Experts",
    status: "Réussi",
    date: "2026-12-14",
    time: "10:15",
    icon: CheckCircle,
    color: "green",
  },
  {
    id: 3,
    title: "Projet refusé",
    description: "Un projet entrepreneurial a été refusé.",
    person: "Komlan Adjo",
    category: "Projets",
    status: "Refusé",
    date: "2026-12-13",
    time: "14:30",
    icon: XCircle,
    color: "red",
  },
  {
    id: 4,
    title: "Paramètres modifiés",
    description: "Les paramètres de la plateforme ont été modifiés.",
    person: "Administrateur",
    category: "Système",
    status: "Réussi",
    date: "2026-12-13",
    time: "11:20",
    icon: Shield,
    color: "purple",
  },
  {
    id: 5,
    title: "Rendez-vous créé",
    description: "Un rendez-vous avec un expert a été enregistré.",
    person: "Akouvi Mensah",
    category: "Rendez-vous",
    status: "En attente",
    date: "2026-12-12",
    time: "16:05",
    icon: Calendar,
    color: "amber",
  },
  {
    id: 6,
    title: "Nouveau projet soumis",
    description: "Un utilisateur a soumis un nouveau projet.",
    person: "Yao Kossi",
    category: "Projets",
    status: "En attente",
    date: "2026-12-12",
    time: "08:50",
    icon: FileText,
    color: "blue",
  },
];

const colorStyles = {
  blue: "bg-blue-50 text-blue-700",
  green: "bg-green-50 text-green-700",
  red: "bg-red-50 text-red-700",
  purple: "bg-purple-50 text-purple-700",
  amber: "bg-amber-50 text-amber-700",
};

export default function AdminActivity() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activities] = useState(initialActivities);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Toutes");
  const [status, setStatus] = useState("Tous");

  // Recherche et filtres appliqués aux activités.
  const filteredActivities = activities.filter((activity) => {
    const searchMatch =
      activity.title.toLowerCase().includes(search.toLowerCase()) ||
      activity.person.toLowerCase().includes(search.toLowerCase()) ||
      activity.description.toLowerCase().includes(search.toLowerCase());

    const categoryMatch =
      category === "Toutes" || activity.category === category;

    const statusMatch = status === "Tous" || activity.status === status;

    return searchMatch && categoryMatch && statusMatch;
  });

  const stats = [
    {
      label: "Total des activités",
      value: activities.length,
      icon: Activity,
      color: "bg-green-50 text-green-700",
    },
    {
      label: "Actions réussies",
      value: activities.filter((a) => a.status === "Réussi").length,
      icon: CheckCircle,
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "En attente",
      value: activities.filter((a) => a.status === "En attente").length,
      icon: Clock,
      color: "bg-amber-50 text-amber-700",
    },
    {
      label: "Actions refusées",
      value: activities.filter((a) => a.status === "Refusé").length,
      icon: XCircle,
      color: "bg-red-50 text-red-700",
    },
  ];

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
              href="/admin/activity"
              className="flex items-center gap-3 rounded-xl bg-green-500/20 px-4 py-3 text-sm font-semibold text-white"
            >
              <Activity size={19} />
              Journal d'activité
            </a>

            <a
              href="/admin/settings"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-green-100 hover:bg-white/10"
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
              <h2 className="text-xl font-bold text-gray-900">
                Journal d'activité
              </h2>
              <p className="hidden text-sm text-gray-500 sm:block">
                Suivez les événements importants de NEXORA.
              </p>
            </div>
          </div>

          <Bell size={20} className="text-gray-500" />
        </header>

        <div className="p-5 sm:p-8">
          {/* Présentation */}
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-green-700">
              Administration / Journal d'activité
            </p>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Historique des activités
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Consultez les actions réalisées sur la plateforme.
            </p>
          </div>

          {/* Cartes statistiques */}
          <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{stat.label}</p>
                      <h3 className="mt-2 text-3xl font-bold text-gray-900">
                        {stat.value}
                      </h3>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.color}`}>
                      <Icon size={23} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Filtres */}
          <section className="mb-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Filter size={19} className="text-green-700" />
              <h3 className="font-bold text-gray-900">Rechercher et filtrer</h3>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="relative">
                <Search
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Rechercher une activité..."
                  className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-green-600"
                />
              </div>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600"
              >
                <option value="Toutes">Toutes les catégories</option>
                <option value="Utilisateurs">Utilisateurs</option>
                <option value="Experts">Experts</option>
                <option value="Projets">Projets</option>
                <option value="Système">Système</option>
                <option value="Rendez-vous">Rendez-vous</option>
              </select>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600"
              >
                <option value="Tous">Tous les statuts</option>
                <option value="Réussi">Réussi</option>
                <option value="En attente">En attente</option>
                <option value="Refusé">Refusé</option>
              </select>
            </div>
          </section>

          {/* Liste des activités */}
          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-2 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-bold text-gray-900">Activités récentes</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {filteredActivities.length} activité(s) affichée(s)
                </p>
              </div>

              <span className="rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
                Données de démonstration
              </span>
            </div>

            {filteredActivities.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {filteredActivities.map((activity) => {
                  const Icon = activity.icon;

                  return (
                    <div
                      key={activity.id}
                      className="flex flex-col gap-4 p-5 transition hover:bg-gray-50 sm:flex-row sm:items-center"
                    >
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                          colorStyles[activity.color]
                        }`}
                      >
                        <Icon size={22} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-semibold text-gray-900">
                            {activity.title}
                          </h4>

                          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600">
                            {activity.category}
                          </span>
                        </div>

                        <p className="mt-1 text-sm text-gray-500">
                          {activity.description}
                        </p>

                        <p className="mt-2 text-xs text-gray-500">
                          Personne concernée :{" "}
                          <span className="font-semibold text-gray-700">
                            {activity.person}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            activity.status === "Réussi"
                              ? "bg-green-50 text-green-700"
                              : activity.status === "Refusé"
                                ? "bg-red-50 text-red-700"
                                : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {activity.status}
                        </span>

                        <div className="text-right text-xs text-gray-500">
                          <p>{activity.date}</p>
                          <p className="mt-1">{activity.time}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-12 text-center">
                <Activity size={35} className="mx-auto mb-3 text-gray-300" />
                <h4 className="font-semibold text-gray-800">
                  Aucune activité trouvée
                </h4>
                <p className="mt-1 text-sm text-gray-500">
                  Essayez de modifier votre recherche ou vos filtres.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
