import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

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

// Menus de navigation du tableau de bord.
const navigation = [
  { label: "Vue d'ensemble", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Mon profil", icon: UserRound, path: "/profile" },
  {
    label: "Préparer ma retraite",
    icon: ClipboardList,
    path: "/retirement-preparation",
  },
  { label: "Opportunités", icon: BriefcaseBusiness, path: "/opportunities" },
  { label: "Mes projets", icon: Target, path: "/my-projects" },
  { label: "Assistant IA", icon: Bot, path: "/assistant" },
  { label: "Rendez-vous experts", icon: CalendarDays, path: "/appointments" },
  { label: "Notifications", icon: Bell, path: "/notifications" },
];

// Éléments accessibles depuis la recherche.
const searchItems = [
  {
    title: "Tableau de bord",
    description: "Vue d'ensemble de votre espace personnel",
    path: "/dashboard",
    keywords: "accueil statistiques espace personnel",
    icon: LayoutDashboard,
  },
  {
    title: "Mon profil",
    description: "Consulter et modifier vos informations personnelles",
    path: "/profile",
    keywords: "compte utilisateur informations identité",
    icon: UserRound,
  },
  {
    title: "Préparer ma retraite",
    description: "Construire votre projet de préparation à la retraite",
    path: "/retirement-preparation",
    keywords: "retraite pension avenir préparation",
    icon: Wallet,
  },
  {
    title: "Mon diagnostic",
    description: "Compléter ou consulter votre diagnostic",
    path: "/diagnostic",
    keywords: "évaluation situation besoins diagnostic",
    icon: ClipboardList,
  },
  {
    title: "Opportunités",
    description: "Explorer les opportunités entrepreneuriales",
    path: "/opportunities",
    keywords: "entrepreneuriat agriculture commerce investissement",
    icon: BriefcaseBusiness,
  },
  {
    title: "Mes projets",
    description: "Consulter et gérer vos projets",
    path: "/my-projects",
    keywords: "projet entreprise création suivi activité",
    icon: Target,
  },
  {
    title: "Assistant IA",
    description: "Obtenir des idées et des conseils",
    path: "/assistant",
    keywords: "intelligence artificielle aide conseils chatbot",
    icon: Bot,
  },
  {
    title: "Rendez-vous experts",
    description: "Prendre et consulter vos demandes de rendez-vous",
    path: "/appointments",
    keywords: "rendez-vous expert calendrier réservation rencontre",
    icon: CalendarDays,
  },
  {
    title: "Notifications",
    description: "Consulter vos notifications",
    path: "/notifications",
    keywords: "alertes messages informations",
    icon: Bell,
  },
  {
    title: "Paramètres",
    description: "Gérer les préférences de votre compte",
    path: "/settings",
    keywords: "paramètres préférences configuration compte sécurité",
    icon: Settings,
  },
];

// Normalise le texte pour faciliter la recherche.
const normalizeText = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

// Récupère le statut du diagnostic sauvegardé.
const getDiagnosticStatus = () => {
  try {
    const savedData = localStorage.getItem("nexora_diagnostic");

    if (!savedData) {
      return false;
    }

    const diagnostic = JSON.parse(savedData);

    return diagnostic.completed === true;
  } catch (error) {
    console.error("Erreur lors de la récupération du diagnostic :", error);
    return false;
  }
};

// Récupère les demandes de rendez-vous enregistrées localement.
const getAppointmentCount = () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem("nexora_appointments") || "[]",
    );

    return Array.isArray(saved) ? saved.length : 0;
  } catch {
    return 0;
  }
};

function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const [diagnosticCompleted] = useState(getDiagnosticStatus);
  const [appointmentCount] = useState(getAppointmentCount);

  const location = useLocation();

  // Filtre les éléments selon le texte saisi.
  const filteredSearchItems = search.trim()
    ? searchItems.filter((item) => {
        const searchableText = normalizeText(
          `${item.title} ${item.description} ${item.keywords}`,
        );

        return searchableText.includes(normalizeText(search));
      })
    : [];

  // Ferme les résultats après navigation.
  const closeSearch = () => {
    setSearch("");
    setSearchOpen(false);
  };

  // Ferme le menu mobile et la recherche.
  const closeNavigation = () => {
    setMenuOpen(false);
    closeSearch();
  };

  return (
    <div className="min-h-screen bg-[#f5f7f5] text-[#183b2b]">
      {/* BARRE LATÉRALE */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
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

          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Fermer le menu"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-7">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
            Menu principal
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={closeNavigation}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#e9f2ec] text-[#174b35]"
                      : "text-gray-500 hover:bg-gray-50 hover:text-[#174b35]"
                  }`}
                >
                  <Icon size={19} />
                  <span>{item.label}</span>

                  {isActive && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-[#2d8056]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-10 border-t border-gray-100 pt-6">
            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
              Préférences
            </p>

            <Link
              to="/settings"
              onClick={closeNavigation}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                location.pathname === "/settings"
                  ? "bg-[#e9f2ec] font-medium text-[#174b35]"
                  : "text-gray-500 hover:bg-gray-50 hover:text-[#174b35]"
              }`}
            >
              <Settings size={19} />
              Paramètres
            </Link>

            <Link
              to="/login"
              onClick={closeNavigation}
              className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-500 hover:bg-red-50"
            >
              <LogOut size={19} />
              Déconnexion
            </Link>
          </div>
        </div>

        <div className="m-5 rounded-2xl bg-[#174b35] p-5 text-white">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
            <Bot size={21} />
          </div>

          <h3 className="font-semibold">Besoin d'aide ?</h3>

          <p className="mt-2 text-xs leading-5 text-white/70">
            Notre assistant intelligent vous accompagne dans vos projets.
          </p>

          <Link
            to="/assistant"
            onClick={closeNavigation}
            className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-white transition hover:text-[#b8dec5]"
          >
            Découvrir l'assistant <ArrowRight size={15} />
          </Link>
        </div>
      </aside>

      {/* FOND DU MENU MOBILE */}
      {menuOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* CONTENU PRINCIPAL */}
      <main className="min-h-screen lg:ml-72">
        {/* BARRE SUPÉRIEURE */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white/95 px-5 backdrop-blur-md sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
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
            {/* RECHERCHE */}
            <div className="relative hidden md:block">
              <div className="flex w-64 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2.5 transition focus-within:border-[#3b9463] focus-within:ring-2 focus-within:ring-[#3b9463]/10 lg:w-72">
                <Search size={18} className="shrink-0 text-gray-400" />

                <input
                  type="search"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      closeSearch();
                    }
                  }}
                  placeholder="Rechercher..."
                  aria-label="Rechercher dans NEXORA"
                  aria-expanded={searchOpen && search.trim().length > 0}
                  className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                />

                {search && (
                  <button
                    type="button"
                    onClick={closeSearch}
                    aria-label="Effacer la recherche"
                    className="shrink-0 rounded-md p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              {searchOpen && search.trim().length > 0 && (
                <>
                  <button
                    type="button"
                    aria-label="Fermer les résultats de recherche"
                    onClick={() => setSearchOpen(false)}
                    className="fixed inset-0 z-30 cursor-default"
                  />

                  <div className="absolute right-0 top-full z-40 mt-2 w-80 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl lg:w-96">
                    <div className="border-b border-gray-100 px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Résultats de recherche
                      </p>
                    </div>

                    {filteredSearchItems.length > 0 ? (
                      <div className="max-h-80 overflow-y-auto p-2">
                        {filteredSearchItems.map((item) => {
                          const Icon = item.icon;

                          return (
                            <Link
                              key={item.path}
                              to={item.path}
                              onClick={closeNavigation}
                              className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-[#f5f8f5]"
                            >
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e9f2ec] text-[#246b45]">
                                <Icon size={19} />
                              </div>

                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-[#183b2b]">
                                  {item.title}
                                </p>

                                <p className="mt-1 text-xs text-gray-400">
                                  {item.description}
                                </p>
                              </div>

                              <ArrowRight
                                size={16}
                                className="shrink-0 text-gray-400"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="px-5 py-8 text-center">
                        <Search size={25} className="mx-auto text-gray-300" />

                        <p className="mt-3 text-sm font-semibold text-gray-700">
                          Aucun résultat trouvé
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          Essayez un autre mot-clé.
                        </p>
                      </div>
                    )}

                    <div className="border-t border-gray-100 bg-gray-50 px-4 py-2">
                      <p className="text-[11px] text-gray-400">
                        Recherchez une rubrique de votre espace NEXORA.
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* NOTIFICATIONS */}
            <Link
              to="/notifications"
              aria-label="Voir les notifications"
              title="Voir les notifications"
              className="relative rounded-xl p-2.5 text-gray-500 transition hover:bg-gray-100 hover:text-[#174b35]"
            >
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-500" />
            </Link>

            {/* PROFIL UTILISATEUR */}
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

        {/* CORPS DU TABLEAU DE BORD */}
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
          {/* BIENVENUE */}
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

            <Link
              to="/my-projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174b35] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#103b29]"
            >
              <Plus size={18} />
              Nouveau projet
            </Link>
          </section>

          {/* STATISTIQUES */}
          <section className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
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
                <div className="h-full w-[65%] rounded-full bg-[#3b9463]" />
              </div>
            </div>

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

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <CalendarDays size={21} />
              </div>

              <span className="mt-5 block text-sm text-gray-500">
                Rendez-vous
              </span>

              <h3 className="mt-1 text-2xl font-bold text-[#183b2b]">
                {String(appointmentCount).padStart(2, "0")}
              </h3>

              <p className="mt-3 text-xs text-gray-400">
                Demandes enregistrées
              </p>

              <Link
                to="/appointments"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#246b45] hover:gap-2"
              >
                Gérer mes rendez-vous <ArrowRight size={14} />
              </Link>
            </div>
          </section>

          {/* PRÉPARATION À LA RETRAITE ET ASSISTANT IA */}
          <section className="mb-8 grid gap-6 xl:grid-cols-3">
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

              <div className="mt-7">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-600">
                    Progression de votre parcours
                  </span>

                  <span className="font-bold text-[#246b45]">35%</span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full w-[35%] rounded-full bg-[#3b9463]" />
                </div>
              </div>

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

                <Link
                  to="/diagnostic"
                  className={`block rounded-xl border p-4 transition hover:shadow-sm ${
                    diagnosticCompleted
                      ? "border-green-200 bg-green-50 hover:bg-green-100"
                      : "border-transparent bg-[#f5f8f5] hover:border-green-200 hover:bg-[#e9f2ec]"
                  }`}
                >
                  <span className="text-xs font-semibold text-[#42815d]">
                    ÉTAPE 02
                  </span>

                  <p className="mt-2 text-sm font-semibold text-[#183b2b]">
                    Mon diagnostic
                  </p>

                  <p
                    className={`mt-1 text-xs font-medium ${
                      diagnosticCompleted ? "text-green-700" : "text-orange-600"
                    }`}
                  >
                    {diagnosticCompleted
                      ? "✓ Diagnostic terminé"
                      : "À compléter"}
                  </p>

                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#246b45]">
                    {diagnosticCompleted
                      ? "Consulter mon diagnostic"
                      : "Commencer le diagnostic"}

                    <ArrowRight size={14} />
                  </span>
                </Link>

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

            {/* ASSISTANT IA */}
            <div className="relative overflow-hidden rounded-2xl bg-[#174b35] p-6 text-white shadow-sm">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/5" />
              <div className="absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-white/5" />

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

                <Link
                  to="/assistant"
                  onClick={closeNavigation}
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white/20 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/30"
                >
                  Découvrir l'assistant <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </section>

          {/* MES PROJETS */}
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

              <Link
                to="/my-projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#246b45] hover:gap-3"
              >
                Voir tous les projets <ChevronRight size={17} />
              </Link>
            </div>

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

            <Link
              to="/my-projects"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 py-4 text-sm font-semibold text-[#246b45] transition hover:border-green-700 hover:bg-[#f5f8f5]"
            >
              <Plus size={18} />
              Ajouter un projet
            </Link>
          </section>

          {/* ACTIVITÉ RÉCENTE */}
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

          {/* PIED DE PAGE */}
          <footer className="py-8 text-center text-xs text-gray-400">
            © 2026 NEXORA. Tous droits réservés.
            <p className="mt-1">Entreprendre. Préparer. Développer.</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
