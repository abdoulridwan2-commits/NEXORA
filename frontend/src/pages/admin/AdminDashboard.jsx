import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserRoundCheck,
  BriefcaseBusiness,
  FolderKanban,
  Settings,
  Menu,
  X,
  Bell,
  Search,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Activity,
} from "lucide-react";

function AdminDashboard() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Données de démonstration : elles seront remplacées par les données du backend.
  const statistics = [
    {
      title: "Utilisateurs inscrits",
      value: "1 248",
      evolution: "+12,5 %",
      positive: true,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Experts actifs",
      value: "86",
      evolution: "+8,2 %",
      positive: true,
      icon: UserRoundCheck,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Projets enregistrés",
      value: "324",
      evolution: "+15,4 %",
      positive: true,
      icon: FolderKanban,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Demandes en attente",
      value: "18",
      evolution: "-3,1 %",
      positive: false,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  // Activités fictives récentes.
  const recentActivities = [
    {
      id: 1,
      title: "Nouvel utilisateur inscrit",
      description: "Un nouveau compte utilisateur a été créé.",
      time: "Il y a 10 minutes",
      icon: Users,
      color: "text-blue-600 bg-blue-50",
    },
    {
      id: 2,
      title: "Demande de validation expert",
      description: "Un expert a soumis son profil pour validation.",
      time: "Il y a 35 minutes",
      icon: UserRoundCheck,
      color: "text-green-600 bg-green-50",
    },
    {
      id: 3,
      title: "Nouveau projet enregistré",
      description: "Un bénéficiaire a ajouté un projet entrepreneurial.",
      time: "Il y a 1 heure",
      icon: BriefcaseBusiness,
      color: "text-purple-600 bg-purple-50",
    },
  ];

  // Demandes fictives de validation.
  const pendingRequests = [
    {
      id: 1,
      name: "Koffi Mensah",
      domain: "Entrepreneuriat",
      date: "15 décembre 2026",
    },
    {
      id: 2,
      name: "Ama Johnson",
      domain: "Agriculture",
      date: "14 décembre 2026",
    },
    {
      id: 3,
      name: "Komlan Dossou",
      domain: "Gestion financière",
      date: "13 décembre 2026",
    },
  ];

  // Liens de navigation de l'administrateur.
  const navigation = [
    {
      name: "Tableau de bord",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Utilisateurs",
      path: "/admin/users",
      icon: Users,
    },
    {
      name: "Experts",
      path: "/admin/experts",
      icon: UserRoundCheck,
    },
    {
      name: "Projets",
      path: "/admin/projects",
      icon: FolderKanban,
    },
    {
      name: "Abonnements",
      path: "/admin/subscriptions",
      icon: BriefcaseBusiness,
    },
    {
      name: "Paramètres",
      path: "/admin/settings",
      icon: Settings,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F8F5] text-gray-800">
      {/* Bouton du menu mobile */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed left-4 top-4 z-40 rounded-xl bg-white p-3 shadow-lg lg:hidden"
        aria-label="Ouvrir le menu"
      >
        <Menu size={22} />
      </button>

      {/* Fond sombre du menu mobile */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Barre latérale administrateur */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col bg-[#102F25] text-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between border-b border-white/10 px-7 py-7">
          <Link to="/admin/dashboard" className="text-2xl font-bold">
            NEXORA<span className="text-green-400">.</span>
            <p className="mt-1 text-xs font-normal text-green-200">
              Administration
            </p>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
            aria-label="Fermer le menu"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-7">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  active
                    ? "bg-green-600 text-white shadow-lg"
                    : "text-green-100 hover:bg-white/10"
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Informations administrateur */}
        <div className="border-t border-white/10 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600">
              <ShieldCheck size={21} />
            </div>

            <div>
              <p className="font-semibold">Administrateur</p>
              <p className="text-xs text-green-200">Espace sécurisé</p>
            </div>
          </div>

          <Link
            to="/"
            className="mt-5 block text-sm text-green-200 hover:text-white"
          >
            Retour au site
          </Link>
        </div>
      </aside>

      {/* Contenu principal */}
      <main className="min-h-screen lg:ml-72">
        {/* En-tête */}
        <header className="flex flex-col gap-4 border-b border-gray-100 bg-white px-6 py-6 pl-20 sm:px-8 sm:pl-24 lg:flex-row lg:items-center lg:justify-between lg:pl-8">
          <div>
            <p className="text-sm text-gray-500">
              Administration / Tableau de bord
            </p>

            <h1 className="mt-1 text-2xl font-bold text-[#123D2C] sm:text-3xl">
              Tableau de bord
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Gérez et supervisez l'ensemble de la plateforme NEXORA.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="relative rounded-xl border border-gray-200 p-3 text-gray-600 hover:bg-gray-50"
              aria-label="Notifications"
              title="Notifications"
            >
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex items-center gap-2 rounded-xl bg-green-50 px-3 py-2">
              <ShieldCheck size={20} className="text-green-700" />
              <span className="text-sm font-semibold text-green-800">
                Administrateur
              </span>
            </div>
          </div>
        </header>

        <section className="space-y-7 p-4 sm:p-6 lg:p-8">
          {/* Message de bienvenue */}
          <div className="rounded-2xl bg-gradient-to-r from-[#123D2C] to-[#1B6845] p-6 text-white sm:p-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm text-green-100">Espace de supervision</p>

                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                  Bienvenue dans NEXORA
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-relaxed text-green-100">
                  Suivez les activités, gérez les comptes et veillez au bon
                  fonctionnement de votre plateforme.
                </p>
              </div>

              <div className="hidden h-20 w-20 items-center justify-center rounded-2xl bg-white/10 sm:flex">
                <ShieldCheck size={42} />
              </div>
            </div>
          </div>

          {/* Indicateurs principaux */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {statistics.map((stat) => {
              const Icon = stat.icon;
              const TrendIcon = stat.positive ? TrendingUp : TrendingDown;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className={`rounded-xl p-3 ${stat.color}`}>
                      <Icon size={23} />
                    </div>

                    <span
                      className={`flex items-center gap-1 text-xs font-semibold ${
                        stat.positive ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      <TrendIcon size={14} />
                      {stat.evolution}
                    </span>
                  </div>

                  <p className="mt-5 text-sm text-gray-500">{stat.title}</p>

                  <h3 className="mt-1 text-3xl font-bold text-[#123D2C]">
                    {stat.value}
                  </h3>
                </div>
              );
            })}
          </div>

          {/* Activités et demandes */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {/* Activités récentes */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-[#123D2C]">
                    Activités récentes
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Les dernières activités de la plateforme.
                  </p>
                </div>

                <Activity size={21} className="text-green-700" />
              </div>

              <div className="mt-6 space-y-5">
                {recentActivities.map((activity) => {
                  const Icon = activity.icon;

                  return (
                    <div key={activity.id} className="flex gap-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${activity.color}`}
                      >
                        <Icon size={21} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-gray-800">
                          {activity.title}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          {activity.description}
                        </p>

                        <p className="mt-2 text-xs text-gray-400">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Demandes de validation */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-bold text-[#123D2C]">
                    Demandes de validation
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Profils experts en attente de vérification.
                  </p>
                </div>

                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                  18 en attente
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {pendingRequests.map((request) => (
                  <div
                    key={request.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {request.name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {request.domain}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Demande : {request.date}
                      </p>
                    </div>

                    <span className="flex items-center gap-1 text-xs font-medium text-amber-600">
                      <AlertCircle size={15} />
                      En attente
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/admin/experts"
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-green-50 py-3 text-sm font-semibold text-green-800 transition hover:bg-green-100"
              >
                Voir les demandes
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          {/* Raccourcis administrateur */}
          <div>
            <h2 className="font-bold text-[#123D2C]">Accès rapide</h2>

            <p className="mt-1 text-sm text-gray-500">
              Accédez directement aux principales sections.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <Link
                to="/admin/users"
                className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <Users size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Utilisateurs
                    </h3>
                    <p className="text-xs text-gray-500">Gérer les comptes</p>
                  </div>
                </div>
                <ArrowRight size={18} className="text-gray-400" />
              </Link>

              <Link
                to="/admin/experts"
                className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-green-50 p-3 text-green-600">
                    <UserRoundCheck size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Experts</h3>
                    <p className="text-xs text-gray-500">Valider les profils</p>
                  </div>
                </div>
                <ArrowRight size={18} className="text-gray-400" />
              </Link>

              <Link
                to="/admin/projects"
                className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                    <FolderKanban size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Projets</h3>
                    <p className="text-xs text-gray-500">
                      Superviser les projets
                    </p>
                  </div>
                </div>
                <ArrowRight size={18} className="text-gray-400" />
              </Link>
            </div>
          </div>

          {/* Mention de démonstration */}
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <strong>Version de démonstration :</strong> les chiffres, les
            demandes et les activités affichés sont fictifs. Les fonctions
            réelles de gestion et de validation seront connectées au backend.
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
