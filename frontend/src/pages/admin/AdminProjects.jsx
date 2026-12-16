import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  FolderKanban,
  Settings,
  Search,
  Bell,
  Menu,
  X,
  Eye,
  CheckCircle,
  XCircle,
  Archive,
  Clock,
  Briefcase,
  TrendingUp,
  Filter,
} from "lucide-react";

const initialProjects = [
  {
    id: 1,
    name: "Ferme agricole moderne",
    owner: "Koffi Mensah",
    sector: "Agriculture",
    budget: "5 000 000 FCFA",
    date: "12 déc. 2026",
    status: "En attente",
    description:
      "Projet de production maraîchère avec des techniques agricoles modernes et un système d'irrigation.",
  },
  {
    id: 2,
    name: "Transformation du manioc",
    owner: "Ama Adjovi",
    sector: "Agroalimentaire",
    budget: "3 500 000 FCFA",
    date: "10 déc. 2026",
    status: "Approuvé",
    description:
      "Unité de transformation du manioc en gari et autres produits dérivés destinés au marché local.",
  },
  {
    id: 3,
    name: "Plateforme de livraison",
    owner: "Yao Kodjo",
    sector: "Technologie",
    budget: "8 000 000 FCFA",
    date: "08 déc. 2026",
    status: "En attente",
    description:
      "Solution numérique pour faciliter la livraison de produits et marchandises dans les villes du Togo.",
  },
  {
    id: 4,
    name: "Élevage de volailles",
    owner: "Akouvi Dodzi",
    sector: "Élevage",
    budget: "2 000 000 FCFA",
    date: "05 déc. 2026",
    status: "Rejeté",
    description:
      "Développement d'une ferme avicole pour la production et la commercialisation de poulets.",
  },
  {
    id: 5,
    name: "Centre de formation numérique",
    owner: "Komlan Agbé",
    sector: "Éducation",
    budget: "6 000 000 FCFA",
    date: "03 déc. 2026",
    status: "Approuvé",
    description:
      "Création d'un centre de formation aux compétences numériques pour les jeunes et les adultes.",
  },
];

const statusStyles = {
  "En attente": "bg-amber-100 text-amber-700",
  Approuvé: "bg-green-100 text-green-700",
  Rejeté: "bg-red-100 text-red-700",
  Archivé: "bg-gray-100 text-gray-600",
};

export default function AdminProjects() {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [sectorFilter, setSectorFilter] = useState("Tous");
  const [selectedProject, setSelectedProject] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Filtrer les projets selon la recherche et les filtres sélectionnés.
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(search.toLowerCase()) ||
      project.owner.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "Tous" || project.status === statusFilter;

    const matchesSector =
      sectorFilter === "Tous" || project.sector === sectorFilter;

    return matchesSearch && matchesStatus && matchesSector;
  });

  // Mettre à jour le statut d'un projet.
  const updateStatus = (id, newStatus) => {
    setProjects((currentProjects) =>
      currentProjects.map((project) =>
        project.id === id ? { ...project, status: newStatus } : project,
      ),
    );

    setSelectedProject((currentProject) =>
      currentProject?.id === id
        ? { ...currentProject, status: newStatus }
        : currentProject,
    );
  };

  const pendingCount = projects.filter(
    (project) => project.status === "En attente",
  ).length;

  const approvedCount = projects.filter(
    (project) => project.status === "Approuvé",
  ).length;

  const rejectedCount = projects.filter(
    (project) => project.status === "Rejeté",
  ).length;

  const archivedCount = projects.filter(
    (project) => project.status === "Archivé",
  ).length;

  const sectors = [
    "Tous",
    ...new Set(projects.map((project) => project.sector)),
  ];

  return (
    <div className="min-h-screen bg-[#f5f8f5] text-gray-800">
      {/* Fond sombre sur mobile lorsque le menu est ouvert */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Barre latérale de navigation */}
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
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-green-100 transition hover:bg-white/10"
            >
              <LayoutDashboard size={19} />
              Tableau de bord
            </a>

            <a
              href="/admin/users"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-green-100 transition hover:bg-white/10"
            >
              <Users size={19} />
              Utilisateurs
            </a>

            <a
              href="/admin/experts"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-green-100 transition hover:bg-white/10"
            >
              <UserCheck size={19} />
              Experts
            </a>

            <a
              href="/admin/projects"
              className="flex items-center gap-3 rounded-xl bg-green-500/20 px-4 py-3 text-sm font-semibold text-white"
            >
              <FolderKanban size={19} />
              Projets
            </a>

            <a
              href="/admin/settings"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-green-100 transition hover:bg-white/10"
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
              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                Gestion des projets
              </h2>
              <p className="hidden text-sm text-gray-500 sm:block">
                Suivez et gérez les projets soumis sur NEXORA.
              </p>
            </div>
          </div>

          <button
            className="relative rounded-xl border border-gray-200 p-3 text-gray-600 hover:bg-gray-50"
            aria-label="Notifications"
          >
            <Bell size={19} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
          </button>
        </header>

        <div className="p-5 sm:p-8">
          {/* Présentation */}
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-green-700">
              Administration / Projets
            </p>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Suivi des projets
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Consultez les projets et gérez leur statut depuis cet espace.
            </p>
          </div>

          {/* Cartes statistiques */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total des projets"
              value={projects.length}
              icon={<Briefcase size={22} />}
              color="bg-blue-50 text-blue-700"
            />
            <StatCard
              title="En attente"
              value={pendingCount}
              icon={<Clock size={22} />}
              color="bg-amber-50 text-amber-700"
            />
            <StatCard
              title="Approuvés"
              value={approvedCount}
              icon={<CheckCircle size={22} />}
              color="bg-green-50 text-green-700"
            />
            <StatCard
              title="Rejetés / Archivés"
              value={rejectedCount + archivedCount}
              icon={<TrendingUp size={22} />}
              color="bg-purple-50 text-purple-700"
            />
          </div>

          {/* Recherche et filtres */}
          <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2 font-semibold text-gray-800">
              <Filter size={18} className="text-green-700" />
              Recherche et filtres
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  placeholder="Nom du projet ou porteur..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600"
              >
                <option value="Tous">Tous les statuts</option>
                <option value="En attente">En attente</option>
                <option value="Approuvé">Approuvé</option>
                <option value="Rejeté">Rejeté</option>
                <option value="Archivé">Archivé</option>
              </select>

              <select
                value={sectorFilter}
                onChange={(event) => setSectorFilter(event.target.value)}
                className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600"
              >
                {sectors.map((sector) => (
                  <option key={sector} value={sector}>
                    {sector === "Tous" ? "Tous les secteurs" : sector}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Tableau des projets */}
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-2 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-bold text-gray-900">Liste des projets</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {filteredProjects.length} projet(s) trouvé(s)
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-6 py-4">Projet</th>
                    <th className="px-6 py-4">Porteur</th>
                    <th className="px-6 py-4">Secteur</th>
                    <th className="px-6 py-4">Budget estimé</th>
                    <th className="px-6 py-4">Statut</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredProjects.map((project) => (
                    <tr
                      key={project.id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900">
                          {project.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {project.date}
                        </p>
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {project.owner}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {project.sector}
                      </td>

                      <td className="px-6 py-4 font-medium text-gray-700">
                        {project.budget}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            statusStyles[project.status]
                          }`}
                        >
                          {project.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedProject(project)}
                            title="Voir les détails"
                            className="rounded-lg bg-blue-50 p-2 text-blue-700 hover:bg-blue-100"
                          >
                            <Eye size={17} />
                          </button>

                          {project.status === "En attente" && (
                            <>
                              <button
                                onClick={() =>
                                  updateStatus(project.id, "Approuvé")
                                }
                                title="Approuver"
                                className="rounded-lg bg-green-50 p-2 text-green-700 hover:bg-green-100"
                              >
                                <CheckCircle size={17} />
                              </button>

                              <button
                                onClick={() =>
                                  updateStatus(project.id, "Rejeté")
                                }
                                title="Rejeter"
                                className="rounded-lg bg-red-50 p-2 text-red-700 hover:bg-red-100"
                              >
                                <XCircle size={17} />
                              </button>
                            </>
                          )}

                          {project.status !== "Archivé" && (
                            <button
                              onClick={() =>
                                updateStatus(project.id, "Archivé")
                              }
                              title="Archiver"
                              className="rounded-lg bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
                            >
                              <Archive size={17} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredProjects.length === 0 && (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-6 py-12 text-center text-gray-500"
                      >
                        Aucun projet ne correspond à votre recherche.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* Fenêtre de détails d'un projet */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">
                  Détails du projet
                </p>
                <h3 className="mt-1 text-xl font-bold text-gray-900">
                  {selectedProject.name}
                </h3>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <Detail label="Porteur du projet" value={selectedProject.owner} />
              <Detail
                label="Secteur d'activité"
                value={selectedProject.sector}
              />
              <Detail label="Budget estimé" value={selectedProject.budget} />
              <Detail label="Date de soumission" value={selectedProject.date} />
              <div>
                <p className="mb-1 font-semibold text-gray-700">Description</p>
                <p className="leading-relaxed text-gray-600">
                  {selectedProject.description}
                </p>
              </div>
              <div>
                <p className="mb-2 font-semibold text-gray-700">Statut</p>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    statusStyles[selectedProject.status]
                  }`}
                >
                  {selectedProject.status}
                </span>
              </div>
            </div>

            {selectedProject.status === "En attente" && (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => updateStatus(selectedProject.id, "Approuvé")}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-3 font-semibold text-white hover:bg-green-800"
                >
                  <CheckCircle size={18} />
                  Approuver
                </button>

                <button
                  onClick={() => updateStatus(selectedProject.id, "Rejeté")}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 font-semibold text-red-700 hover:bg-red-100"
                >
                  <XCircle size={18} />
                  Rejeter
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Composant réutilisable pour les cartes statistiques.
function StatCard({ title, value, icon, color }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={`rounded-xl p-3 ${color}`}>{icon}</div>
      </div>
      <p className="mt-4 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

// Composant réutilisable pour afficher une information dans la fenêtre.
function Detail({ label, value }) {
  return (
    <div>
      <p className="mb-1 font-semibold text-gray-700">{label}</p>
      <p className="text-gray-600">{value}</p>
    </div>
  );
}
