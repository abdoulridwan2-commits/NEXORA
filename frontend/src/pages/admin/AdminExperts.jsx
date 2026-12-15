import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  FolderKanban,
  CreditCard,
  Settings,
  Search,
  Bell,
  Menu,
  X,
  Eye,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock3,
  Mail,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  GraduationCap,
  LogOut,
  ArrowUpRight,
  Filter,
} from "lucide-react";

// Données fictives pour tester l'interface.
// Elles seront remplacées par les données du backend.
const initialExperts = [
  {
    id: 1,
    name: "Komlan Agbéko",
    email: "komlan.agbeko@example.com",
    specialty: "Entrepreneuriat",
    experience: "8 ans",
    location: "Lomé",
    status: "Approuvé",
    date: "18/11/2026",
    education: "Master en gestion",
    biography:
      "Expert en accompagnement entrepreneurial et développement des entreprises.",
  },
  {
    id: 2,
    name: "Kodjo Lawson",
    email: "kodjo.lawson@example.com",
    specialty: "Finance",
    experience: "6 ans",
    location: "Kara",
    status: "En attente",
    date: "22/11/2026",
    education: "Master en finance",
    biography:
      "Spécialiste en gestion financière et accompagnement des porteurs de projets.",
  },
  {
    id: 3,
    name: "Akossiwa Mensah",
    email: "akossiwa.mensah@example.com",
    specialty: "Agriculture",
    experience: "10 ans",
    location: "Atakpamé",
    status: "Approuvé",
    date: "25/11/2026",
    education: "Ingénieure agronome",
    biography:
      "Accompagne les entrepreneurs agricoles et les organisations rurales.",
  },
  {
    id: 4,
    name: "Kossi Tchalla",
    email: "kossi.tchalla@example.com",
    specialty: "Marketing",
    experience: "5 ans",
    location: "Lomé",
    status: "En attente",
    date: "28/11/2026",
    education: "Master en marketing",
    biography: "Conseiller en stratégie commerciale et communication digitale.",
  },
  {
    id: 5,
    name: "Afi Dossou",
    email: "afi.dossou@example.com",
    specialty: "Gestion de projet",
    experience: "7 ans",
    location: "Sokodé",
    status: "Suspendu",
    date: "02/12/2026",
    education: "Master en management",
    biography: "Spécialiste du suivi et de l'évaluation des projets.",
  },
];

// Navigation de l'espace administrateur.
const adminLinks = [
  { label: "Vue générale", path: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Utilisateurs", path: "/admin/users", icon: Users },
  { label: "Experts", path: "/admin/experts", icon: UserCheck },
  { label: "Projets", path: "/admin/projects", icon: FolderKanban },
  { label: "Abonnements", path: "/admin/subscriptions", icon: CreditCard },
  { label: "Paramètres", path: "/admin/settings", icon: Settings },
];

function AdminExperts() {
  const location = useLocation();

  const [experts, setExperts] = useState(initialExperts);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Recherche et filtrage des experts.
  const filteredExperts = useMemo(() => {
    return experts.filter((expert) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        expert.name.toLowerCase().includes(searchText) ||
        expert.email.toLowerCase().includes(searchText) ||
        expert.specialty.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "Tous" || expert.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [experts, search, statusFilter]);

  // Calcul automatique des statistiques.
  const approvedCount = experts.filter(
    (expert) => expert.status === "Approuvé",
  ).length;

  const pendingCount = experts.filter(
    (expert) => expert.status === "En attente",
  ).length;

  const suspendedCount = experts.filter(
    (expert) => expert.status === "Suspendu",
  ).length;

  // Modifier le statut d'un expert.
  const updateExpertStatus = (id, newStatus) => {
    setExperts((currentExperts) =>
      currentExperts.map((expert) =>
        expert.id === id ? { ...expert, status: newStatus } : expert,
      ),
    );

    setSelectedExpert((currentExpert) =>
      currentExpert?.id === id
        ? { ...currentExpert, status: newStatus }
        : currentExpert,
    );
  };

  // Couleurs des différents statuts.
  const getStatusStyle = (status) => {
    switch (status) {
      case "Approuvé":
        return "bg-green-50 text-green-700";
      case "En attente":
        return "bg-amber-50 text-amber-700";
      case "Suspendu":
        return "bg-red-50 text-red-700";
      case "Rejeté":
        return "bg-gray-100 text-gray-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8F5] text-gray-800">
      {/* Fond sombre du menu mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* BARRE LATÉRALE */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-gray-100 bg-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-6">
          <Link to="/admin/dashboard" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-green-700 to-green-950 text-xl font-bold text-white">
              N
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide text-green-950">
                NEXORA
              </h1>
              <p className="text-xs text-gray-400">Administration</p>
            </div>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
            aria-label="Fermer le menu"
          >
            <X size={21} />
          </button>
        </div>

        <div className="px-5 pt-7">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Menu principal
          </p>

          <nav className="space-y-2">
            {adminLinks.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-green-50 text-green-800"
                      : "text-gray-500 hover:bg-gray-50 hover:text-green-800"
                  }`}
                >
                  <Icon size={19} />
                  <span>{item.label}</span>

                  {active && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-green-700" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-gray-100 p-5">
          <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-800">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">
                Administrateur
              </p>
              <p className="text-xs text-gray-400">Espace de gestion</p>
            </div>
          </div>
        </div>
      </aside>

      {/* CONTENU PRINCIPAL */}
      <main className="min-h-screen lg:ml-72">
        {/* EN-TÊTE */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
              aria-label="Ouvrir le menu"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-gray-900 md:text-xl">
                Gestion des experts
              </h2>
              <p className="hidden text-xs text-gray-400 sm:block">
                Administration / Experts
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="relative rounded-xl border border-gray-100 p-2.5 text-gray-500 hover:bg-gray-50"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="hidden items-center gap-2 border-l border-gray-100 pl-4 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-800">
                A
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Admin NEXORA
                </p>
                <p className="text-xs text-gray-400">Administrateur</p>
              </div>
            </div>
          </div>
        </header>

        {/* CONTENU */}
        <div className="space-y-7 p-5 md:p-8">
          {/* INTRODUCTION */}
          <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-gray-500">
                Consultez et gérez les profils des experts.
              </p>
              <h3 className="mt-1 text-2xl font-bold text-gray-900">
                Réseau des experts
              </h3>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm font-medium text-green-800">
              <UserCheck size={18} />
              {experts.length} experts enregistrés
            </div>
          </section>

          {/* STATISTIQUES */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
                <UserCheck size={21} />
              </div>
              <p className="mt-5 text-sm text-gray-500">Total des experts</p>
              <h4 className="mt-1 text-3xl font-bold text-gray-900">
                {experts.length}
              </h4>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <CheckCircle2 size={21} />
              </div>
              <p className="mt-5 text-sm text-gray-500">Experts approuvés</p>
              <h4 className="mt-1 text-3xl font-bold text-gray-900">
                {approvedCount}
              </h4>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <Clock3 size={21} />
              </div>
              <p className="mt-5 text-sm text-gray-500">Demandes en attente</p>
              <h4 className="mt-1 text-3xl font-bold text-gray-900">
                {pendingCount}
              </h4>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <XCircle size={21} />
              </div>
              <p className="mt-5 text-sm text-gray-500">Experts suspendus</p>
              <h4 className="mt-1 text-3xl font-bold text-gray-900">
                {suspendedCount}
              </h4>
            </div>
          </section>

          {/* LISTE DES EXPERTS */}
          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="border-b border-gray-100 p-5 md:p-6">
              <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
                <div>
                  <h3 className="font-bold text-gray-900">Liste des experts</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    Examinez les profils et les demandes d'inscription.
                  </p>
                </div>

                <div className="relative w-full xl:max-w-xs">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Nom, e-mail ou spécialité..."
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>
              </div>

              {/* FILTRE */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Filter size={17} />
                  Filtrer :
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-green-600"
                >
                  <option value="Tous">Tous les statuts</option>
                  <option value="Approuvé">Approuvé</option>
                  <option value="En attente">En attente</option>
                  <option value="Suspendu">Suspendu</option>
                  <option value="Rejeté">Rejeté</option>
                </select>

                <button
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("Tous");
                  }}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-green-800 hover:bg-green-50"
                >
                  Réinitialiser
                </button>
              </div>
            </div>

            {/* TABLEAU */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">
                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Expert</th>
                    <th className="px-6 py-4 font-semibold">Spécialité</th>
                    <th className="px-6 py-4 font-semibold">Expérience</th>
                    <th className="px-6 py-4 font-semibold">Localisation</th>
                    <th className="px-6 py-4 font-semibold">Statut</th>
                    <th className="px-6 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredExperts.map((expert) => (
                    <tr
                      key={expert.id}
                      className="transition hover:bg-gray-50/70"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 font-semibold text-green-800">
                            {expert.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-800">
                              {expert.name}
                            </p>
                            <p className="mt-1 text-xs text-gray-400">
                              {expert.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {expert.specialty}
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {expert.experience}
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {expert.location}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(expert.status)}`}
                        >
                          {expert.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedExpert(expert)}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-green-50 hover:text-green-700"
                            title="Consulter le profil"
                          >
                            <Eye size={18} />
                          </button>

                          {expert.status === "En attente" && (
                            <>
                              <button
                                onClick={() =>
                                  updateExpertStatus(expert.id, "Approuvé")
                                }
                                className="rounded-lg p-2 text-green-700 hover:bg-green-50"
                                title="Approuver"
                              >
                                <CheckCircle2 size={18} />
                              </button>

                              <button
                                onClick={() =>
                                  updateExpertStatus(expert.id, "Rejeté")
                                }
                                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                                title="Rejeter"
                              >
                                <XCircle size={18} />
                              </button>
                            </>
                          )}

                          {expert.status === "Approuvé" && (
                            <button
                              onClick={() =>
                                updateExpertStatus(expert.id, "Suspendu")
                              }
                              className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                              title="Suspendre"
                            >
                              <XCircle size={18} />
                            </button>
                          )}

                          {expert.status === "Suspendu" && (
                            <button
                              onClick={() =>
                                updateExpertStatus(expert.id, "Approuvé")
                              }
                              className="rounded-lg p-2 text-green-700 hover:bg-green-50"
                              title="Réactiver"
                            >
                              <CheckCircle2 size={18} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredExperts.length === 0 && (
                <div className="px-6 py-14 text-center">
                  <UserCheck size={35} className="mx-auto text-gray-300" />
                  <p className="mt-3 font-semibold text-gray-700">
                    Aucun expert trouvé
                  </p>
                  <p className="mt-1 text-sm text-gray-400">
                    Modifiez votre recherche ou votre filtre.
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-gray-100 px-6 py-4 text-sm text-gray-400 sm:flex-row">
              <p>{filteredExperts.length} expert(s) affiché(s)</p>
              <p>Données de démonstration</p>
            </div>
          </section>
        </div>
      </main>

      {/* FENÊTRE DE DÉTAILS DU PROFIL */}
      {selectedExpert && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-950/50 p-4"
          onClick={() => setSelectedExpert(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                Profil de l'expert
              </h3>

              <button
                onClick={() => setSelectedExpert(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-2xl font-bold text-green-800">
                {selectedExpert.name.charAt(0)}
              </div>

              <div>
                <h4 className="text-lg font-bold text-gray-900">
                  {selectedExpert.name}
                </h4>
                <span
                  className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(selectedExpert.status)}`}
                >
                  {selectedExpert.status}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-4 rounded-xl bg-gray-50 p-4">
              <div className="flex items-center gap-3 text-sm">
                <Mail size={18} className="text-gray-400" />
                <span className="break-all text-gray-700">
                  {selectedExpert.email}
                </span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <BriefcaseBusiness size={18} className="text-gray-400" />
                <span className="text-gray-700">
                  Spécialité : {selectedExpert.specialty}
                </span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <GraduationCap size={18} className="text-gray-400" />
                <span className="text-gray-700">
                  Formation : {selectedExpert.education}
                </span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <CalendarDays size={18} className="text-gray-400" />
                <span className="text-gray-700">
                  Expérience : {selectedExpert.experience}
                </span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <MapPin size={18} className="text-gray-400" />
                <span className="text-gray-700">
                  Localisation : {selectedExpert.location}
                </span>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <p className="mb-2 text-sm font-semibold text-gray-800">
                  Présentation
                </p>
                <p className="text-sm leading-6 text-gray-600">
                  {selectedExpert.biography}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {selectedExpert.status === "En attente" && (
                <>
                  <button
                    onClick={() =>
                      updateExpertStatus(selectedExpert.id, "Approuvé")
                    }
                    className="flex-1 rounded-xl bg-green-700 px-4 py-3 text-sm font-semibold text-white hover:bg-green-800"
                  >
                    Approuver la demande
                  </button>

                  <button
                    onClick={() =>
                      updateExpertStatus(selectedExpert.id, "Rejeté")
                    }
                    className="flex-1 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 hover:bg-red-100"
                  >
                    Rejeter la demande
                  </button>
                </>
              )}

              {selectedExpert.status === "Approuvé" && (
                <button
                  onClick={() =>
                    updateExpertStatus(selectedExpert.id, "Suspendu")
                  }
                  className="flex-1 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 hover:bg-red-100"
                >
                  Suspendre cet expert
                </button>
              )}

              {selectedExpert.status === "Suspendu" && (
                <button
                  onClick={() =>
                    updateExpertStatus(selectedExpert.id, "Approuvé")
                  }
                  className="flex-1 rounded-xl bg-green-700 px-4 py-3 text-sm font-semibold text-white hover:bg-green-800"
                >
                  Réactiver cet expert
                </button>
              )}

              <button
                onClick={() => setSelectedExpert(null)}
                className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminExperts;
