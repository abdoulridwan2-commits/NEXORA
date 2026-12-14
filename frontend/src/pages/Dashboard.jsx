import { useState } from "react";

// Link permet de naviguer sans recharger le site.
// useLocation permet de connaître la page actuellement ouverte.
import { Link, useLocation } from "react-router-dom";

// Importation des icônes utilisées dans le Dashboard.
import {
  LayoutDashboard,
  UserRound,
  BriefcaseBusiness,
  ClipboardList,
  Bot,
  CalendarDays,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  ArrowUpRight,
  ArrowRight,
  TrendingUp,
  Wallet,
  Target,
  Clock3,
  Plus,
  ChevronRight,
} from "lucide-react";

// Liste des menus et des routes des pages disponibles.
const navigation = [
  {
    label: "Vue d'ensemble",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    label: "Mon profil",
    icon: UserRound,
    path: "/profile",
  },
  {
    label: "Préparer ma retraite",
    icon: ClipboardList,
    path: "/retirement-preparation",
  },
  {
    label: "Opportunités",
    icon: BriefcaseBusiness,
    path: "/opportunities",
  },
  {
    label: "Mes projets",
    icon: Target,
    path: "/my-projects",
  },
  {
    label: "Assistant IA",
    icon: Bot,
    path: "/assistant",
  },
  {
    label: "Rendez-vous experts",
    icon: CalendarDays,
    path: null,
  },
  {
    // Accès à la page des notifications.
    label: "Notifications",
    icon: Bell,
    path: "/notifications",
  },
];

function Dashboard() {
  // Contrôle l'ouverture du menu sur les petits écrans.
  const [menuOpen, setMenuOpen] = useState(false);

  // Récupère l'adresse actuelle pour identifier le menu actif.
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#f5f7f5] text-[#183b2b]">
      {/* Barre latérale de navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo et identité de NEXORA */}
        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-7">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#174b35] text-xl font-bold text-white">
              N
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide text-[#174b35]">
                NEXORA
              </h1>

              <p className="text-[10px] tracking-widest text-gray-400">
                VOTRE AVENIR COMMENCE AUJOURD'HUI
              </p>
            </div>
          </Link>

          {/* Bouton de fermeture du menu mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Fermer le menu"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation principale */}
        <div className="flex-1 overflow-y-auto px-5 py-7">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
            Menu principal
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              // Récupère l'icône correspondant au menu.
              const Icon = item.icon;

              // Vérifie si le menu correspond à la page actuelle.
              const isActive = location.pathname === item.path;

              return (
                <div key={item.label}>
                  {/* Les pages disponibles utilisent Link pour naviguer. */}
                  {item.path ? (
                    <Link
                      to={item.path}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                        isActive
                          ? "bg-[#e9f2ec] text-[#174b35]"
                          : "text-gray-500 hover:bg-gray-50 hover:text-[#174b35]"
                      }`}
                    >
                      <Icon size={19} />

                      <span>{item.label}</span>

                      {/* Indicateur du menu actuellement sélectionné */}
                      {isActive && (
                        <span className="ml-auto h-2 w-2 rounded-full bg-[#2d8056]"></span>
                      )}
                    </Link>
                  ) : (
                    // Les pages pas encore disponibles restent désactivées.
                    <span
                      title="Cette fonctionnalité sera bientôt disponible."
                      className="flex cursor-not-allowed items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-400"
                    >
                      <Icon size={19} />
                      <span>{item.label}</span>
                    </span>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Paramètres et déconnexion */}
          <div className="mt-10 border-t border-gray-100 pt-6">
            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
              Préférences
            </p>

            {/* Paramètres : page à développer ultérieurement */}
            <span className="flex cursor-not-allowed items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-400">
              <Settings size={19} />
              Paramètres
            </span>

            {/* Déconnexion : retour à la page de connexion */}
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-500 hover:bg-red-50"
            >
              <LogOut size={19} />
              Déconnexion
            </Link>
          </div>
        </div>

        {/* Encadré de présentation de l'assistant IA */}
        <div className="m-5 rounded-2xl bg-[#174b35] p-5 text-white">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
            <Bot size={21} />
          </div>

          <h3 className="font-semibold">Besoin d'aide ?</h3>

          <p className="mt-2 text-xs leading-5 text-white/70">
            Notre assistant intelligent vous accompagne dans vos projets.
          </p>

          {/* Accès direct à la page Assistant IA */}
          <Link
            to="/assistant"
            onClick={() => setMenuOpen(false)}
            className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-white transition hover:text-[#b8dec5]"
          >
            Découvrir l'assistant <ArrowRight size={15} />
          </Link>
        </div>
      </aside>

      {/* Fond sombre lorsque le menu mobile est ouvert */}
      {menuOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Zone principale du tableau de bord */}
      <main className="min-h-screen lg:ml-72">
        {/* Barre supérieure */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white/95 px-5 backdrop-blur-md sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            {/* Menu hamburger visible sur mobile */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Ouvrir le menu"
              className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="font-semibold text-[#183b2b]">Tableau de bord</h2>

              <p className="hidden text-xs text-gray-400 sm:block">
                Gérez votre avenir depuis un seul espace.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            {/* Barre de recherche décorative */}
            <button
              type="button"
              className="hidden items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-400 md:flex"
            >
              <Search size={17} />
              Rechercher...
            </button>

            {/* Cloche cliquable : ouvre la page Notifications */}
            <Link
              to="/notifications"
              aria-label="Voir les notifications"
              title="Voir les notifications"
              className="relative rounded-xl p-2.5 text-gray-500 transition hover:bg-gray-100 hover:text-[#174b35]"
            >
              <Bell size={20} />

              {/* Indicateur visuel provisoire */}
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-500"></span>
            </Link>

            {/* Avatar et informations du compte fictif */}
            <div className="flex items-center gap-3 border-l border-gray-100 pl-3 sm:pl-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e5efe8] font-bold text-[#174b35]">
                RA
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-gray-800">
                  Ridwan Abdoulaye
                </p>

                <p className="text-xs text-gray-400">Compte utilisateur</p>
              </div>
            </div>
          </div>
        </header>

        {/* Contenu du tableau de bord */}
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
          {/* Message de bienvenue */}
          <section className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <p className="mb-2 text-sm font-medium text-[#42815d]">
                VOTRE ESPACE PERSONNEL
              </p>

              <h1 className="text-2xl font-bold tracking-tight text-[#183b2b] sm:text-3xl">
                Bonjour, Ridwan !
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
                Bienvenue sur NEXORA. Continuez à préparer votre avenir et à
                développer vos projets.
              </p>
            </div>

            {/* Accès à la gestion des projets */}
            <Link
              to="/my-projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174b35] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#103b29]"
            >
              <Plus size={18} />
              Nouveau projet
            </Link>
          </section>

          {/* Cartes de statistiques */}
          <section className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {/* Carte 1 : progression du profil */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e9f2ec] text-[#246b45]">
                  <UserRound size={21} />
                </div>

                <span className="text-xs font-medium text-[#42815d]">
                  À compléter
                </span>
              </div>

              <p className="mt-5 text-sm text-gray-500">Profil utilisateur</p>

              <h3 className="mt-1 text-2xl font-bold text-[#183b2b]">65%</h3>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100">
                <div className="h-full w-[65%] rounded-full bg-[#3b9463]"></div>
              </div>
            </div>

            {/* Carte 2 : projets entrepreneuriaux */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <BriefcaseBusiness size={21} />
                </div>

                <span className="text-xs font-medium text-blue-600">
                  Activité
                </span>
              </div>

              <p className="mt-5 text-sm text-gray-500">Mes projets</p>

              <h3 className="mt-1 text-2xl font-bold text-[#183b2b]">02</h3>

              <p className="mt-3 text-xs text-gray-400">Projets enregistrés</p>
            </div>

            {/* Carte 3 : opportunités */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <TrendingUp size={21} />
                </div>

                <span className="text-xs font-medium text-orange-600">
                  À explorer
                </span>
              </div>

              <p className="mt-5 text-sm text-gray-500">Opportunités</p>

              <h3 className="mt-1 text-2xl font-bold text-[#183b2b]">12</h3>

              <p className="mt-3 text-xs text-gray-400">
                Opportunités disponibles
              </p>
            </div>

            {/* Carte 4 : rendez-vous */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <CalendarDays size={21} />
              </div>

              <span className="mt-5 block text-sm text-gray-500">
                Rendez-vous
              </span>

              <h3 className="mt-1 text-2xl font-bold text-[#183b2b]">01</h3>

              <p className="mt-3 text-xs text-gray-400">Rendez-vous à venir</p>
            </div>
          </section>

          {/* Préparation à la retraite et assistant IA */}
          <section className="mb-8 grid gap-6 xl:grid-cols-3">
            {/* Bloc de préparation à la retraite */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#e9f2ec] text-[#246b45]">
                    <Wallet size={22} />
                  </div>

                  <h2 className="text-lg font-bold text-[#183b2b]">
                    Préparer ma retraite
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Construisez progressivement votre projet d'avenir.
                  </p>
                </div>

                <span className="w-fit rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600">
                  En cours
                </span>
              </div>

              {/* Progression fictive du parcours */}
              <div className="mt-7">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-600">
                    Progression de votre parcours
                  </span>

                  <span className="font-bold text-[#246b45]">35%</span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full w-[35%] rounded-full bg-[#3b9463]"></div>
                </div>
              </div>

              {/* Étapes du parcours */}
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-[#f5f8f5] p-4">
                  <span className="text-xs font-semibold text-[#42815d]">
                    ÉTAPE 01
                  </span>

                  <p className="mt-2 text-sm font-semibold text-[#183b2b]">
                    Mon profil
                  </p>

                  <p className="mt-1 text-xs text-gray-400">À compléter</p>
                </div>

                <div className="rounded-xl bg-[#f5f8f5] p-4">
                  <span className="text-xs font-semibold text-[#42815d]">
                    ÉTAPE 02
                  </span>

                  <p className="mt-2 text-sm font-semibold text-[#183b2b]">
                    Mon diagnostic
                  </p>

                  <p className="mt-1 text-xs text-gray-400">À commencer</p>
                </div>

                <div className="rounded-xl bg-[#f5f8f5] p-4">
                  <span className="text-xs font-semibold text-[#42815d]">
                    ÉTAPE 03
                  </span>

                  <p className="mt-2 text-sm font-semibold text-[#183b2b]">
                    Mon plan d'action
                  </p>

                  <p className="mt-1 text-xs text-gray-400">À venir</p>
                </div>
              </div>

              {/* Liens vers les pages de préparation */}
              <div className="mt-6 flex flex-wrap gap-5">
                <Link
                  to="/profile"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#246b45] hover:gap-3"
                >
                  Compléter mon profil <ArrowRight size={17} />
                </Link>

                <Link
                  to="/retirement-preparation"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#246b45] hover:gap-3"
                >
                  Voir mon parcours <ArrowRight size={17} />
                </Link>
              </div>
            </div>

            {/* Bloc de présentation de l'assistant IA */}
            <div className="relative overflow-hidden rounded-2xl bg-[#174b35] p-6 text-white shadow-sm">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/5"></div>
              <div className="absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-white/5"></div>

              <div className="relative">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                  <Bot size={25} />
                </div>

                <span className="text-xs font-semibold uppercase tracking-widest text-[#b8dec5]">
                  Intelligence artificielle
                </span>

                <h2 className="mt-3 text-xl font-bold">
                  Votre assistant NEXORA
                </h2>

                <p className="mt-3 text-sm leading-6 text-white/75">
                  Besoin d'une idée d'entreprise ou de conseils pour préparer
                  votre retraite ? Commencez une conversation avec notre
                  assistant intelligent.
                </p>

                {/* Lien vers la page de l'assistant */}
                <Link
                  to="/assistant"
                  onClick={() => setMenuOpen(false)}
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white/20 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/30"
                >
                  Découvrir l'assistant <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </section>

          {/* Section des projets entrepreneuriaux */}
          <section
            id="projets"
            className="mb-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
          >
            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-[#183b2b]">
                  Mes projets entrepreneuriaux
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Retrouvez ici les projets que vous développez.
                </p>
              </div>

              {/* Lien vers la liste complète des projets */}
              <Link
                to="/my-projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#246b45] hover:gap-3"
              >
                Voir tous les projets <ChevronRight size={17} />
              </Link>
            </div>

            {/* Exemple de projet enregistré */}
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e9f2ec] text-[#246b45]">
                  <BriefcaseBusiness size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#183b2b]">
                    Projet entrepreneurial
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    Dernière mise à jour : récemment
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:gap-8">
                <div>
                  <p className="text-xs text-gray-400">Statut</p>

                  <span className="mt-1 inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-600">
                    En préparation
                  </span>
                </div>

                <Link
                  to="/my-projects"
                  aria-label="Consulter les projets"
                  className="rounded-lg p-2 text-[#246b45] transition hover:bg-[#e9f2ec]"
                >
                  <ArrowUpRight size={20} />
                </Link>
              </div>
            </div>

            {/* Accès à la création d'un nouveau projet */}
            <Link
              to="/my-projects"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 py-4 text-sm font-semibold text-[#246b45] transition hover:border-green-700 hover:bg-[#f5f8f5]"
            >
              <Plus size={18} />
              Ajouter un projet
            </Link>
          </section>

          {/* Activité récente */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-[#183b2b]">
                Activité récente
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Suivez les dernières activités de votre espace.
              </p>
            </div>

            <div className="flex items-start gap-4 border-b border-gray-100 py-4">
              <div className="rounded-xl bg-[#e9f2ec] p-3 text-[#246b45]">
                <UserRound size={19} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700">
                  Votre espace utilisateur a été créé.
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Bienvenue sur NEXORA
                </p>
              </div>

              <span className="flex items-center gap-1 text-xs text-gray-400">
                <Clock3 size={13} /> Récent
              </span>
            </div>

            <div className="flex items-start gap-4 py-4">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Target size={19} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700">
                  Découvrez les possibilités de votre espace.
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Explorez les services de NEXORA
                </p>
              </div>

              <span className="flex items-center gap-1 text-xs text-gray-400">
                <Clock3 size={13} /> Récent
              </span>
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

// Exportation du composant pour son utilisation dans App.jsx.
export default Dashboard;
