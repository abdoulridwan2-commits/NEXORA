import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  CalendarDays,
  Users,
  MessageCircle,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Clock3,
  ArrowRight,
  CheckCircle,
  BriefcaseBusiness,
} from "lucide-react";

// Menus de navigation de l'espace expert.
const navigation = [
  {
    label: "Tableau de bord",
    icon: LayoutDashboard,
    path: "/expert/dashboard",
  },
  { label: "Mon profil expert", icon: UserRound, path: "/expert/profile" },
  {
    label: "Mes rendez-vous",
    icon: CalendarDays,
    path: "/expert/appointments",
  },
  { label: "Mes bénéficiaires", icon: Users, path: "/expert/beneficiaries" },
  { label: "Messagerie", icon: MessageCircle, path: "/expert/messages" },
];

function ExpertDashboard() {
  // Contrôle l'ouverture du menu sur mobile.
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Données fictives pour la première maquette.
  const statistics = [
    {
      label: "Bénéficiaires",
      value: "18",
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Rendez-vous",
      value: "05",
      icon: CalendarDays,
      color: "bg-purple-50 text-purple-600",
    },
    {
      label: "Accompagnements terminés",
      value: "12",
      icon: CheckCircle,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Messages non lus",
      value: "03",
      icon: MessageCircle,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7f5] text-[#183b2b]">
      {/* Barre latérale */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Identité de NEXORA */}
        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-7">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#174b35] text-xl font-bold text-white">
              N
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#174b35]">NEXORA</h1>
              <p className="text-[10px] tracking-widest text-gray-400">
                ESPACE EXPERT
              </p>
            </div>
          </Link>

          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Fermer le menu"
            className="lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto px-5 py-7">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
            Espace professionnel
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-[#e9f2ec] text-[#174b35]"
                    : "text-gray-500 hover:bg-gray-50 hover:text-[#174b35]"
                }`}
              >
                <Icon size={19} />
                {item.label}
                {isActive && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-[#2d8056]" />
                )}
              </Link>
            );
          })}

          <div className="mt-8 border-t border-gray-100 pt-6">
            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
              Préférences
            </p>
            <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-500 hover:bg-gray-50">
              <Settings size={19} />
              Paramètres
            </button>
            <Link
              to="/login"
              className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-500 hover:bg-red-50"
            >
              <LogOut size={19} />
              Déconnexion
            </Link>
          </div>
        </nav>

        {/* Présentation de la mission de l'expert */}
        <div className="m-5 rounded-2xl bg-[#174b35] p-5 text-white">
          <BriefcaseBusiness size={24} />
          <h3 className="mt-3 font-semibold">Votre expertise compte.</h3>
          <p className="mt-2 text-xs leading-5 text-white/70">
            Accompagnez les bénéficiaires de NEXORA dans leurs projets et leur
            avenir.
          </p>
        </div>
      </aside>

      {/* Fond sombre du menu mobile */}
      {menuOpen && (
        <button
          aria-label="Fermer le menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Contenu principal */}
      <main className="min-h-screen lg:ml-72">
        {/* Barre supérieure */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white/95 px-5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Ouvrir le menu"
              className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
            >
              <Menu size={23} />
            </button>
            <div>
              <h2 className="font-semibold">Tableau de bord expert</h2>
              <p className="hidden text-xs text-gray-400 sm:block">
                Gérez votre activité professionnelle.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/notifications"
              aria-label="Notifications"
              className="relative rounded-xl p-2.5 text-gray-500 hover:bg-gray-100"
            >
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-500" />
            </Link>
            <div className="flex items-center gap-3 border-l border-gray-100 pl-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e5efe8] font-bold text-[#174b35]">
                EX
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-gray-800">
                  Expert NEXORA
                </p>
                <p className="text-xs text-gray-400">Compte expert</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          {/* Bienvenue */}
          <section className="mb-8">
            <p className="mb-2 text-sm font-medium text-[#42815d]">
              VOTRE ESPACE PROFESSIONNEL
            </p>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Bienvenue, Expert !
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Retrouvez votre activité et accompagnez les bénéficiaires de
              NEXORA.
            </p>
          </section>

          {/* Statistiques */}
          <section className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {statistics.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                  >
                    <Icon size={21} />
                  </div>
                  <p className="mt-5 text-sm text-gray-500">{stat.label}</p>
                  <h3 className="mt-1 text-2xl font-bold">{stat.value}</h3>
                </div>
              );
            })}
          </section>

          {/* Rendez-vous et mission */}
          <section className="grid gap-6 xl:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold">Prochains rendez-vous</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Vos prochaines séances d'accompagnement.
                  </p>
                </div>
                <Link
                  to="/expert/appointments"
                  className="text-sm font-semibold text-[#246b45]"
                >
                  Tout voir
                </Link>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-semibold text-gray-800">
                    Séance d'accompagnement
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Bénéficiaire : Exemple de bénéficiaire
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                    <CalendarDays size={14} /> Date à confirmer
                  </p>
                </div>
                <span className="w-fit rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600">
                  En attente
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-[#174b35] p-6 text-white">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <Users size={24} />
              </div>
              <h2 className="mt-5 text-xl font-bold">
                Accompagner les projets
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/75">
                Consultez les personnes que vous accompagnez et contribuez au
                développement de leurs projets.
              </p>
              <Link
                to="/expert/beneficiaries"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold hover:bg-white/25"
              >
                Voir les bénéficiaires <ArrowRight size={16} />
              </Link>
            </div>
          </section>

          {/* Activité récente */}
          <section className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold">Activité récente</h2>
            <div className="mt-5 flex items-start gap-4 py-4">
              <div className="rounded-xl bg-[#e9f2ec] p-3 text-[#246b45]">
                <Clock3 size={19} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">
                  Bienvenue dans votre espace expert.
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Votre activité apparaîtra ici.
                </p>
              </div>
            </div>
          </section>

          {/* Pied de page */}
          <footer className="py-8 text-center text-xs text-gray-400">
            © 2026 NEXORA. Tous droits réservés.
            <p className="mt-1">Entreprendre. Préparer. Développer.</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default ExpertDashboard;
