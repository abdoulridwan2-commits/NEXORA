import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  CalendarDays,
  Users,
  MessageCircle,
  Menu,
  X,
  TrendingUp,
  TrendingDown,
  Download,
  ChartColumnIncreasing,
  Target,
  Clock,
  CheckCircle,
  FileText,
} from "lucide-react";

function ExpertStatistics() {
  const location = useLocation();

  // État pour choisir la période d'analyse.
  const [period, setPeriod] = useState("6 mois");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Données fictives pour la démonstration.
  // Elles seront remplacées par les données réelles du backend.
  const statistics = [
    {
      title: "Bénéficiaires accompagnés",
      value: "48",
      evolution: "+12 %",
      positive: true,
      icon: Users,
      description: "Par rapport à la période précédente",
    },
    {
      title: "Rendez-vous réalisés",
      value: "36",
      evolution: "+8 %",
      positive: true,
      icon: CalendarDays,
      description: "Par rapport à la période précédente",
    },
    {
      title: "Projets suivis",
      value: "24",
      evolution: "+5 %",
      positive: true,
      icon: Target,
      description: "Par rapport à la période précédente",
    },
    {
      title: "Taux de réalisation",
      value: "85 %",
      evolution: "-2 %",
      positive: false,
      icon: CheckCircle,
      description: "Par rapport à la période précédente",
    },
  ];

  // Activité mensuelle fictive.
  const monthlyActivity = [
    { month: "Juil.", appointments: 8, beneficiaries: 5 },
    { month: "Août", appointments: 12, beneficiaries: 7 },
    { month: "Sept.", appointments: 10, beneficiaries: 8 },
    { month: "Oct.", appointments: 15, beneficiaries: 10 },
    { month: "Nov.", appointments: 13, beneficiaries: 9 },
    { month: "Déc.", appointments: 18, beneficiaries: 12 },
  ];

  // Répartition fictive des domaines d'accompagnement.
  const domains = [
    { name: "Agriculture", percentage: 40, color: "bg-green-600" },
    { name: "Commerce", percentage: 25, color: "bg-blue-500" },
    { name: "Élevage", percentage: 20, color: "bg-amber-500" },
    { name: "Services", percentage: 15, color: "bg-purple-500" },
  ];

  // Navigation de l'espace expert.
  const navigation = [
    {
      name: "Tableau de bord",
      path: "/expert/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Mon profil",
      path: "/expert/profile",
      icon: UserRound,
    },
    {
      name: "Rendez-vous",
      path: "/expert/appointments",
      icon: CalendarDays,
    },
    {
      name: "Bénéficiaires",
      path: "/expert/beneficiaries",
      icon: Users,
    },
    {
      name: "Messagerie",
      path: "/expert/messages",
      icon: MessageCircle,
    },
    {
      name: "Statistiques",
      path: "/expert/statistics",
      icon: ChartColumnIncreasing,
    },
  ];

  // Calculer la hauteur des barres par rapport à la valeur maximale.
  const maxAppointments = Math.max(
    ...monthlyActivity.map((item) => item.appointments),
  );

  // Export simple d'un rapport CSV à partir des données de démonstration.
  const handleExport = () => {
    const rows = [
      ["Mois", "Rendez-vous", "Nouveaux bénéficiaires"],
      ...monthlyActivity.map((item) => [
        item.month,
        item.appointments,
        item.beneficiaries,
      ]),
    ];

    const csvContent = rows.map((row) => row.join(";")).join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "rapport-expert-nexora.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F5F8F5] text-gray-800">
      {/* Bouton d'ouverture du menu sur mobile */}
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

      {/* Barre latérale */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col bg-[#123D2C] text-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-7 py-7">
          <Link to="/expert/dashboard" className="text-2xl font-bold">
            NEXORA<span className="text-green-400">.</span>
            <p className="mt-1 text-xs font-normal text-green-200">
              Espace expert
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
                    ? "bg-green-500 text-white shadow-lg"
                    : "text-green-100 hover:bg-white/10"
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-5">
          <p className="text-sm text-green-200">Connecté en tant que</p>
          <p className="mt-1 font-semibold">Expert NEXORA</p>
          <Link
            to="/"
            className="mt-4 block text-sm text-green-200 hover:text-white"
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
              Espace expert / Statistiques
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#123D2C] sm:text-3xl">
              Statistiques et rapports
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Analysez votre activité et suivez vos accompagnements.
            </p>
          </div>

          <button
            onClick={handleExport}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#155B3B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123D2C]"
          >
            <Download size={18} />
            Exporter le rapport
          </button>
        </header>

        <section className="space-y-7 p-4 sm:p-6 lg:p-8">
          {/* Sélection de la période */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-[#123D2C]">Vue d'ensemble</h2>
              <p className="mt-1 text-sm text-gray-500">
                Indicateurs de votre activité professionnelle.
              </p>
            </div>

            <select
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-600"
            >
              <option>30 jours</option>
              <option>3 mois</option>
              <option>6 mois</option>
              <option>12 mois</option>
            </select>
          </div>

          {/* Cartes statistiques */}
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
                    <div className="rounded-xl bg-green-50 p-3 text-green-700">
                      <Icon size={22} />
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

                  <p className="mt-2 text-xs text-gray-400">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Graphique d'activité */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-bold text-[#123D2C]">
                  Évolution de l'activité
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Rendez-vous réalisés par mois.
                </p>
              </div>

              <span className="rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
                {period}
              </span>
            </div>

            <div className="mt-8 flex h-64 items-end justify-around gap-3 border-b border-gray-100 px-2">
              {monthlyActivity.map((item) => (
                <div
                  key={item.month}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                >
                  <span className="text-xs font-semibold text-gray-600">
                    {item.appointments}
                  </span>

                  <div
                    className="w-full max-w-12 rounded-t-lg bg-green-600 transition-all hover:bg-green-700"
                    style={{
                      height: `${(item.appointments / maxAppointments) * 75}%`,
                    }}
                    title={`${item.appointments} rendez-vous`}
                  />

                  <span className="text-xs text-gray-500">{item.month}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-5 text-xs text-gray-500">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-green-600" />
                Rendez-vous
              </span>
            </div>
          </div>

          {/* Répartition des domaines et indicateurs */}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {/* Domaines d'accompagnement */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="font-bold text-[#123D2C]">
                Domaines d'accompagnement
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Répartition des projets suivis par secteur.
              </p>

              <div className="mt-7 space-y-6">
                {domains.map((domain) => (
                  <div key={domain.name}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">
                        {domain.name}
                      </span>
                      <span className="text-sm font-semibold text-[#123D2C]">
                        {domain.percentage} %
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                      <div
                        className={`h-full rounded-full ${domain.color}`}
                        style={{ width: `${domain.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Indicateurs de suivi */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="font-bold text-[#123D2C]">Indicateurs de suivi</h2>
              <p className="mt-1 text-sm text-gray-500">
                Quelques indicateurs complémentaires.
              </p>

              <div className="mt-6 space-y-5">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <Clock size={22} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500">
                      Durée moyenne d'accompagnement
                    </p>
                    <p className="mt-1 text-xl font-bold text-[#123D2C]">
                      4,5 mois
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-green-50 p-3 text-green-600">
                    <CheckCircle size={22} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500">
                      Accompagnements terminés
                    </p>
                    <p className="mt-1 text-xl font-bold text-[#123D2C]">32</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                    <FileText size={22} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500">
                      Rapports disponibles
                    </p>
                    <p className="mt-1 text-xl font-bold text-[#123D2C]">12</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Avertissement sur les données */}
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <strong>Note :</strong> ces statistiques sont des données de
            démonstration. Elles ne représentent pas encore l'activité réelle
            d'un expert. Les indicateurs seront calculés à partir des données
            enregistrées dans le backend.
          </div>
        </section>
      </main>
    </div>
  );
}

export default ExpertStatistics;
