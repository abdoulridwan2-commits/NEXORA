import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  CalendarDays,
  Users,
  MessageSquare,
  Bell,
  Menu,
  X,
  Search,
  UserPlus,
  BriefcaseBusiness,
  ChevronRight,
  MapPin,
  Mail,
  Eye,
  TrendingUp,
} from "lucide-react";

// Navigation de l'espace expert.
const navigation = [
  {
    label: "Tableau de bord",
    path: "/expert/dashboard",
    icon: LayoutDashboard,
  },
  { label: "Mon profil", path: "/expert/profile", icon: UserRound },
  { label: "Rendez-vous", path: "/expert/appointments", icon: CalendarDays },
  { label: "Bénéficiaires", path: "/expert/beneficiaries", icon: Users },
  { label: "Messages", path: "/expert/messages", icon: MessageSquare },
];

// Données fictives utilisées pour tester l'interface.
const initialBeneficiaries = [
  {
    id: 1,
    name: "Kossi Mensah",
    email: "kossi.mensah@example.com",
    location: "Lomé, Togo",
    project: "Projet agricole",
    category: "Entrepreneuriat",
    progress: 75,
    status: "En accompagnement",
    initials: "KM",
  },
  {
    id: 2,
    name: "Ama Lawson",
    email: "ama.lawson@example.com",
    location: "Kara, Togo",
    project: "Préparation à la retraite",
    category: "Retraite",
    progress: 45,
    status: "En accompagnement",
    initials: "AL",
  },
  {
    id: 3,
    name: "Komlan Agbeko",
    email: "komlan.agbeko@example.com",
    location: "Sokodé, Togo",
    project: "Création d'une entreprise",
    category: "Entrepreneuriat",
    progress: 90,
    status: "Presque terminé",
    initials: "KA",
  },
  {
    id: 4,
    name: "Akouvi Tchalla",
    email: "akouvi.tchalla@example.com",
    location: "Atakpamé, Togo",
    project: "Développement commercial",
    category: "Développement",
    progress: 25,
    status: "En accompagnement",
    initials: "AT",
  },
];

function ExpertBeneficiaries() {
  const location = useLocation();

  // Gestion de l'affichage du menu sur mobile.
  const [menuOpen, setMenuOpen] = useState(false);

  // Conservation des bénéficiaires affichés.
  const [beneficiaries] = useState(initialBeneficiaries);

  // Recherche et filtres.
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tous");

  // Bénéficiaire dont on souhaite consulter les détails.
  const [selectedBeneficiary, setSelectedBeneficiary] = useState(null);

  // Filtrage par nom, projet et statut.
  const filteredBeneficiaries = beneficiaries.filter((beneficiary) => {
    const matchesSearch =
      beneficiary.name.toLowerCase().includes(search.toLowerCase()) ||
      beneficiary.project.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "Tous" || beneficiary.category === filter;

    return matchesSearch && matchesFilter;
  });

  // Calcul des statistiques.
  const totalBeneficiaries = beneficiaries.length;

  const activeBeneficiaries = beneficiaries.filter(
    (beneficiary) => beneficiary.status === "En accompagnement",
  ).length;

  const completedBeneficiaries = beneficiaries.filter(
    (beneficiary) => beneficiary.progress === 100,
  ).length;

  const averageProgress =
    beneficiaries.length > 0
      ? Math.round(
          beneficiaries.reduce(
            (total, beneficiary) => total + beneficiary.progress,
            0,
          ) / beneficiaries.length,
        )
      : 0;

  return (
    <div className="min-h-screen bg-[#F5F8F5] text-gray-800">
      {/* Menu latéral */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#123C2B] text-white transition-transform duration-300 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-7">
          <Link to="/expert/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl font-bold text-[#123C2B]">
              N
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wide">NEXORA</h1>
              <p className="text-xs text-green-200">Espace expert</p>
            </div>
          </Link>

          <button
            onClick={() => setMenuOpen(false)}
            className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
            aria-label="Fermer le menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-7">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-green-200">
            Espace de travail
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-white text-[#123C2B] shadow-md"
                    : "text-green-50 hover:bg-white/10"
                }`}
              >
                <Icon size={19} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-5">
          <div className="rounded-xl bg-white/10 p-4">
            <p className="text-sm font-semibold">Besoin d'aide ?</p>
            <p className="mt-1 text-xs leading-5 text-green-100">
              L'équipe NEXORA reste disponible pour vous accompagner.
            </p>
          </div>
        </div>
      </aside>

      {/* Fond sombre du menu mobile */}
      {menuOpen && (
        <button
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-label="Fermer le menu"
        />
      )}

      {/* Zone principale */}
      <main className="min-h-screen lg:ml-72">
        {/* Barre supérieure */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
              aria-label="Ouvrir le menu"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Gestion des bénéficiaires
              </h2>
              <p className="hidden text-xs text-gray-500 sm:block">
                Suivez les personnes que vous accompagnez.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              className="relative rounded-xl p-2 text-gray-500 hover:bg-gray-100"
              aria-label="Notifications"
            >
              <Bell size={21} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex items-center gap-3 border-l border-gray-100 pl-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E3F0E7] font-bold text-[#17613D]">
                EX
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-gray-800">
                  Expert NEXORA
                </p>
                <p className="text-xs text-gray-500">Espace expert</p>
              </div>
            </div>
          </div>
        </header>

        {/* Contenu */}
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          {/* Introduction */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-medium text-green-700">
                Espace expert / Bénéficiaires
              </p>
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                Mes bénéficiaires
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Gérez et suivez les personnes que vous accompagnez.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-[#17613D] px-4 py-3 text-sm font-semibold text-white">
              <UserPlus size={18} />
              {totalBeneficiaries} bénéficiaires
            </div>
          </div>

          {/* Statistiques */}
          <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">Total bénéficiaires</p>
                <Users className="text-green-700" size={22} />
              </div>
              <h3 className="mt-3 text-3xl font-bold text-gray-900">
                {totalBeneficiaries.toString().padStart(2, "0")}
              </h3>
              <p className="mt-2 text-xs text-gray-500">
                Personnes enregistrées
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">En accompagnement</p>
                <BriefcaseBusiness className="text-blue-600" size={22} />
              </div>
              <h3 className="mt-3 text-3xl font-bold text-gray-900">
                {activeBeneficiaries.toString().padStart(2, "0")}
              </h3>
              <p className="mt-2 text-xs text-gray-500">
                Accompagnements actifs
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">Terminés</p>
                <TrendingUp className="text-purple-600" size={22} />
              </div>
              <h3 className="mt-3 text-3xl font-bold text-gray-900">
                {completedBeneficiaries.toString().padStart(2, "0")}
              </h3>
              <p className="mt-2 text-xs text-gray-500">
                Accompagnements achevés
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">Progression moyenne</p>
                <TrendingUp className="text-orange-500" size={22} />
              </div>
              <h3 className="mt-3 text-3xl font-bold text-gray-900">
                {averageProgress}%
              </h3>
              <p className="mt-2 text-xs text-gray-500">
                Sur les projets suivis
              </p>
            </div>
          </div>

          {/* Liste des bénéficiaires */}
          <section className="rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="flex flex-col gap-5 border-b border-gray-100 p-5 sm:p-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Liste des bénéficiaires
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Consultez les informations et la progression de chacun.
                </p>
              </div>

              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                {/* Champ de recherche */}
                <div className="relative w-full md:max-w-sm">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Rechercher un bénéficiaire..."
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                {/* Filtres */}
                <div className="flex flex-wrap gap-2">
                  {["Tous", "Entrepreneuriat", "Retraite", "Développement"].map(
                    (category) => (
                      <button
                        key={category}
                        onClick={() => setFilter(category)}
                        className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                          filter === category
                            ? "bg-[#17613D] text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {category}
                      </button>
                    ),
                  )}
                </div>
              </div>
            </div>

            {/* Affichage des bénéficiaires */}
            <div className="divide-y divide-gray-100">
              {filteredBeneficiaries.length > 0 ? (
                filteredBeneficiaries.map((beneficiary) => (
                  <div
                    key={beneficiary.id}
                    className="flex flex-col gap-5 p-5 transition hover:bg-gray-50/70 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E3F0E7] font-bold text-[#17613D]">
                        {beneficiary.initials}
                      </div>

                      <div>
                        <h3 className="font-bold text-gray-900">
                          {beneficiary.name}
                        </h3>

                        <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                          <Mail size={13} />
                          {beneficiary.email}
                        </p>

                        <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                          <MapPin size={13} />
                          {beneficiary.location}
                        </p>

                        <p className="mt-2 text-sm font-medium text-gray-700">
                          {beneficiary.project}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 lg:min-w-64">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs text-gray-500">
                          Progression du projet
                        </span>
                        <span className="text-sm font-bold text-[#17613D]">
                          {beneficiary.progress}%
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-[#258653] transition-all"
                          style={{ width: `${beneficiary.progress}%` }}
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            beneficiary.status === "Presque terminé"
                              ? "bg-blue-50 text-blue-700"
                              : "bg-green-50 text-green-700"
                          }`}
                        >
                          {beneficiary.status}
                        </span>

                        <button
                          onClick={() => setSelectedBeneficiary(beneficiary)}
                          className="flex items-center gap-1.5 text-xs font-semibold text-[#17613D] hover:underline"
                        >
                          <Eye size={15} />
                          Voir le profil
                          <ChevronRight size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-5 py-16 text-center">
                  <Users size={35} className="mx-auto text-gray-300" />
                  <h3 className="mt-4 font-semibold text-gray-800">
                    Aucun bénéficiaire trouvé
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Modifiez votre recherche ou votre filtre.
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Mention sur les données de démonstration */}
          <p className="mt-5 text-xs leading-5 text-gray-400">
            Les bénéficiaires affichés sont des exemples de démonstration. Les
            données seront connectées au backend ultérieurement.
          </p>
        </div>
      </main>

      {/* Fenêtre de détails du bénéficiaire */}
      {selectedBeneficiary && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">
                  Profil du bénéficiaire
                </p>
                <h2 className="mt-1 text-xl font-bold text-gray-900">
                  {selectedBeneficiary.name}
                </h2>
              </div>

              <button
                onClick={() => setSelectedBeneficiary(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Fermer les détails"
              >
                <X size={21} />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs text-gray-500">Adresse e-mail</p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {selectedBeneficiary.email}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Localisation</p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {selectedBeneficiary.location}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Projet accompagné</p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {selectedBeneficiary.project}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Catégorie</p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {selectedBeneficiary.category}
                </p>
              </div>

              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Progression</span>
                  <strong className="text-[#17613D]">
                    {selectedBeneficiary.progress}%
                  </strong>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-[#258653]"
                    style={{
                      width: `${selectedBeneficiary.progress}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedBeneficiary(null)}
              className="mt-7 w-full rounded-xl bg-[#17613D] py-3 text-sm font-semibold text-white transition hover:bg-[#104A2D]"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ExpertBeneficiaries;
