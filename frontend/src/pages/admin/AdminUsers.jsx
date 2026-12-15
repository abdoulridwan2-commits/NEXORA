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
  ShieldAlert,
  UserRound,
  Mail,
  CalendarDays,
  ChevronDown,
  Filter,
  CheckCircle2,
  XCircle,
  Clock3,
  MoreVertical,
  LogOut,
  ArrowUpRight,
} from "lucide-react";

// Données de démonstration.
// Elles seront remplacées par les données de la base de données plus tard.
const initialUsers = [
  {
    id: 1,
    name: "Koffi Mensah",
    email: "koffi.mensah@example.com",
    role: "Utilisateur",
    status: "Actif",
    date: "12/11/2026",
    projects: 3,
  },
  {
    id: 2,
    name: "Ama Adjovi",
    email: "ama.adjovi@example.com",
    role: "Utilisateur",
    status: "Actif",
    date: "15/11/2026",
    projects: 2,
  },
  {
    id: 3,
    name: "Komlan Agbéko",
    email: "komlan.agbeko@example.com",
    role: "Expert",
    status: "Actif",
    date: "18/11/2026",
    projects: 0,
  },
  {
    id: 4,
    name: "Afi Tchalla",
    email: "afi.tchalla@example.com",
    role: "Utilisateur",
    status: "Suspendu",
    date: "20/11/2026",
    projects: 1,
  },
  {
    id: 5,
    name: "Kodjo Lawson",
    email: "kodjo.lawson@example.com",
    role: "Expert",
    status: "En attente",
    date: "22/11/2026",
    projects: 0,
  },
  {
    id: 6,
    name: "Mawuli Dossou",
    email: "mawuli.dossou@example.com",
    role: "Utilisateur",
    status: "Actif",
    date: "25/11/2026",
    projects: 4,
  },
  {
    id: 7,
    name: "Akouvi Soglo",
    email: "akouvi.soglo@example.com",
    role: "Utilisateur",
    status: "Actif",
    date: "28/11/2026",
    projects: 2,
  },
];

// Liens de navigation de l'administrateur.
const adminLinks = [
  {
    label: "Vue générale",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Utilisateurs",
    path: "/admin/users",
    icon: Users,
  },
  {
    label: "Experts",
    path: "/admin/experts",
    icon: UserCheck,
  },
  {
    label: "Projets",
    path: "/admin/projects",
    icon: FolderKanban,
  },
  {
    label: "Abonnements",
    path: "/admin/subscriptions",
    icon: CreditCard,
  },
  {
    label: "Paramètres",
    path: "/admin/settings",
    icon: Settings,
  },
];

function AdminUsers() {
  const location = useLocation();

  // États React : ils permettent de gérer les interactions de la page.
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("Tous");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [selectedUser, setSelectedUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Filtrage des utilisateurs selon la recherche et les filtres sélectionnés.
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole = roleFilter === "Tous" || user.role === roleFilter;

      const matchesStatus =
        statusFilter === "Tous" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  // Calcul des statistiques à partir des données disponibles.
  const activeCount = users.filter((user) => user.status === "Actif").length;
  const suspendedCount = users.filter(
    (user) => user.status === "Suspendu",
  ).length;
  const pendingCount = users.filter(
    (user) => user.status === "En attente",
  ).length;

  // Activation ou suspension d'un compte.
  const toggleUserStatus = (id) => {
    setUsers((currentUsers) =>
      currentUsers.map((user) => {
        if (user.id !== id) return user;

        const newStatus = user.status === "Suspendu" ? "Actif" : "Suspendu";

        return { ...user, status: newStatus };
      }),
    );

    setSelectedUser((currentUser) => {
      if (!currentUser || currentUser.id !== id) return currentUser;

      return {
        ...currentUser,
        status: currentUser.status === "Suspendu" ? "Actif" : "Suspendu",
      };
    });
  };

  // Couleurs correspondant aux différents statuts.
  const getStatusStyle = (status) => {
    switch (status) {
      case "Actif":
        return "bg-green-50 text-green-700";
      case "Suspendu":
        return "bg-red-50 text-red-700";
      case "En attente":
        return "bg-amber-50 text-amber-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8F5] text-gray-800">
      {/* Fond sombre affiché lorsque le menu mobile est ouvert. */}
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

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-gray-800">
                Administrateur
              </p>
              <p className="text-xs text-gray-400">Espace de gestion</p>
            </div>

            <LogOut size={17} className="text-gray-400" />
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
                Gestion des utilisateurs
              </h2>
              <p className="hidden text-xs text-gray-400 sm:block">
                Administration / Utilisateurs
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
              <ChevronDown size={16} className="text-gray-400" />
            </div>
          </div>
        </header>

        {/* ZONE DE TRAVAIL */}
        <div className="space-y-7 p-5 md:p-8">
          {/* INTRODUCTION */}
          <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-gray-500">
                Gérez les comptes de votre plateforme.
              </p>
              <h3 className="mt-1 text-2xl font-bold text-gray-900">
                Tous les utilisateurs
              </h3>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm font-medium text-green-800">
              <Users size={18} />
              {users.length} comptes enregistrés
            </div>
          </section>

          {/* CARTES STATISTIQUES */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-green-50 p-3 text-green-700">
                  <Users size={21} />
                </div>
                <ArrowUpRight size={18} className="text-green-600" />
              </div>
              <p className="mt-5 text-sm text-gray-500">Total des comptes</p>
              <h4 className="mt-1 text-3xl font-bold text-gray-900">
                {users.length}
              </h4>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700 w-fit">
                <UserRound size={21} />
              </div>
              <p className="mt-5 text-sm text-gray-500">Comptes actifs</p>
              <h4 className="mt-1 text-3xl font-bold text-gray-900">
                {activeCount}
              </h4>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="rounded-xl bg-red-50 p-3 text-red-600 w-fit">
                <ShieldAlert size={21} />
              </div>
              <p className="mt-5 text-sm text-gray-500">Comptes suspendus</p>
              <h4 className="mt-1 text-3xl font-bold text-gray-900">
                {suspendedCount}
              </h4>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="rounded-xl bg-amber-50 p-3 text-amber-700 w-fit">
                <Clock3 size={21} />
              </div>
              <p className="mt-5 text-sm text-gray-500">En attente</p>
              <h4 className="mt-1 text-3xl font-bold text-gray-900">
                {pendingCount}
              </h4>
            </div>
          </section>

          {/* TABLEAU DES UTILISATEURS */}
          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="border-b border-gray-100 p-5 md:p-6">
              <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
                <div>
                  <h3 className="font-bold text-gray-900">
                    Liste des utilisateurs
                  </h3>
                  <p className="mt-1 text-sm text-gray-400">
                    Recherchez et gérez les comptes de NEXORA.
                  </p>
                </div>

                {/* Recherche */}
                <div className="relative w-full xl:max-w-xs">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Nom ou adresse e-mail..."
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>
              </div>

              {/* FILTRES */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Filter size={17} />
                  Filtres :
                </div>

                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-green-600"
                >
                  <option value="Tous">Tous les rôles</option>
                  <option value="Utilisateur">Utilisateur</option>
                  <option value="Expert">Expert</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-green-600"
                >
                  <option value="Tous">Tous les statuts</option>
                  <option value="Actif">Actif</option>
                  <option value="Suspendu">Suspendu</option>
                  <option value="En attente">En attente</option>
                </select>

                <button
                  onClick={() => {
                    setSearch("");
                    setRoleFilter("Tous");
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
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Utilisateur</th>
                    <th className="px-6 py-4 font-semibold">Rôle</th>
                    <th className="px-6 py-4 font-semibold">Statut</th>
                    <th className="px-6 py-4 font-semibold">Inscription</th>
                    <th className="px-6 py-4 font-semibold">Projets</th>
                    <th className="px-6 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="transition hover:bg-gray-50/70"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 font-semibold text-green-800">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-800">
                              {user.name}
                            </p>
                            <p className="mt-1 text-xs text-gray-400">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600">
                          {user.role}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(user.status)}`}
                        >
                          {user.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-500">
                        {user.date}
                      </td>

                      <td className="px-6 py-4 text-sm font-medium text-gray-700">
                        {user.projects}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedUser(user)}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-green-50 hover:text-green-700"
                            title="Voir les détails"
                          >
                            <Eye size={18} />
                          </button>

                          <button
                            onClick={() => toggleUserStatus(user.id)}
                            className={`rounded-lg p-2 transition ${
                              user.status === "Suspendu"
                                ? "text-green-700 hover:bg-green-50"
                                : "text-red-500 hover:bg-red-50"
                            }`}
                            title={
                              user.status === "Suspendu"
                                ? "Activer le compte"
                                : "Suspendre le compte"
                            }
                          >
                            {user.status === "Suspendu" ? (
                              <CheckCircle2 size={18} />
                            ) : (
                              <XCircle size={18} />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* MESSAGE SI AUCUN RÉSULTAT */}
              {filteredUsers.length === 0 && (
                <div className="px-6 py-14 text-center">
                  <Users size={35} className="mx-auto text-gray-300" />
                  <p className="mt-3 font-semibold text-gray-700">
                    Aucun utilisateur trouvé
                  </p>
                  <p className="mt-1 text-sm text-gray-400">
                    Modifiez votre recherche ou vos filtres.
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-gray-100 px-6 py-4 text-sm text-gray-400 sm:flex-row">
              <p>{filteredUsers.length} utilisateur(s) affiché(s)</p>
              <p>Données de démonstration</p>
            </div>
          </section>
        </div>
      </main>

      {/* FENÊTRE DE DÉTAILS */}
      {selectedUser && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-950/50 p-4"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                Détails de l'utilisateur
              </h3>

              <button
                onClick={() => setSelectedUser(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-2xl font-bold text-green-800">
                {selectedUser.name.charAt(0)}
              </div>

              <div>
                <h4 className="text-lg font-bold text-gray-900">
                  {selectedUser.name}
                </h4>
                <span
                  className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(selectedUser.status)}`}
                >
                  {selectedUser.status}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-4 rounded-xl bg-gray-50 p-4">
              <div className="flex items-center gap-3 text-sm">
                <Mail size={18} className="text-gray-400" />
                <span className="break-all text-gray-700">
                  {selectedUser.email}
                </span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <UserRound size={18} className="text-gray-400" />
                <span className="text-gray-700">
                  Rôle : {selectedUser.role}
                </span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <CalendarDays size={18} className="text-gray-400" />
                <span className="text-gray-700">
                  Inscription : {selectedUser.date}
                </span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <FolderKanban size={18} className="text-gray-400" />
                <span className="text-gray-700">
                  Projets : {selectedUser.projects}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => toggleUserStatus(selectedUser.id)}
                className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  selectedUser.status === "Suspendu"
                    ? "bg-green-700 text-white hover:bg-green-800"
                    : "bg-red-50 text-red-700 hover:bg-red-100"
                }`}
              >
                {selectedUser.status === "Suspendu"
                  ? "Activer le compte"
                  : "Suspendre le compte"}
              </button>

              <button
                onClick={() => setSelectedUser(null)}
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

export default AdminUsers;
