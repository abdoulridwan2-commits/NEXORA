import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  CalendarDays,
  Users,
  MessageSquare,
  Bell,
  Search,
  Menu,
  X,
  Clock,
  CheckCircle2,
  XCircle,
  CalendarCheck,
  ChevronRight,
} from "lucide-react";

// Navigation commune à l'espace expert.
const navigation = [
  {
    label: "Tableau de bord",
    path: "/expert/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Mon profil",
    path: "/expert/profile",
    icon: UserRound,
  },
  {
    label: "Rendez-vous",
    path: "/expert/appointments",
    icon: CalendarDays,
  },
  {
    label: "Bénéficiaires",
    path: "/expert/beneficiaries",
    icon: Users,
  },
  {
    label: "Messages",
    path: "/expert/messages",
    icon: MessageSquare,
  },
];

// Données de démonstration : elles seront remplacées par les données
// réelles lorsque le backend sera développé.
const initialAppointments = [
  {
    id: 1,
    name: "Kossi Mensah",
    subject: "Création d'entreprise",
    date: "18 décembre 2026",
    time: "09:00",
    type: "En ligne",
    status: "En attente",
  },
  {
    id: 2,
    name: "Ama Lawson",
    subject: "Préparation à la retraite",
    date: "19 décembre 2026",
    time: "10:30",
    type: "En présentiel",
    status: "Confirmé",
  },
  {
    id: 3,
    name: "Komlan Agbeko",
    subject: "Élaboration d'un business plan",
    date: "20 décembre 2026",
    time: "14:00",
    type: "En ligne",
    status: "En attente",
  },
  {
    id: 4,
    name: "Akouvi Tchalla",
    subject: "Conseil en entrepreneuriat",
    date: "15 décembre 2026",
    time: "11:00",
    type: "En ligne",
    status: "Terminé",
  },
];

function ExpertAppointments() {
  // useLocation permet de savoir quelle page du menu est active.
  const location = useLocation();

  // État du menu mobile.
  const [menuOpen, setMenuOpen] = useState(false);

  // État des rendez-vous : permet de modifier leur statut.
  const [appointments, setAppointments] = useState(initialAppointments);

  // État du filtre sélectionné.
  const [filter, setFilter] = useState("Tous");

  // État du champ de recherche.
  const [search, setSearch] = useState("");

  // Fonction pour accepter ou refuser un rendez-vous.
  const updateStatus = (id, newStatus) => {
    setAppointments((previousAppointments) =>
      previousAppointments.map((appointment) =>
        appointment.id === id
          ? { ...appointment, status: newStatus }
          : appointment,
      ),
    );
  };

  // Filtrage des rendez-vous selon leur statut et la recherche.
  const filteredAppointments = appointments.filter((appointment) => {
    const matchesFilter = filter === "Tous" || appointment.status === filter;

    const matchesSearch =
      appointment.name.toLowerCase().includes(search.toLowerCase()) ||
      appointment.subject.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Calcul des statistiques à partir des rendez-vous affichés dans l'état.
  const pendingCount = appointments.filter(
    (appointment) => appointment.status === "En attente",
  ).length;

  const confirmedCount = appointments.filter(
    (appointment) => appointment.status === "Confirmé",
  ).length;

  const completedCount = appointments.filter(
    (appointment) => appointment.status === "Terminé",
  ).length;

  return (
    <div className="min-h-screen bg-[#F5F8F5] text-gray-800">
      {/* Menu latéral */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#123C2B] text-white transition-transform duration-300 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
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

          {/* Bouton de fermeture du menu mobile */}
          <button
            onClick={() => setMenuOpen(false)}
            className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
            aria-label="Fermer le menu"
          >
            <X size={22} />
          </button>
        </div>

        {/* Liens de navigation */}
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
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Pied du menu */}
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
                Gestion des rendez-vous
              </h2>
              <p className="hidden text-xs text-gray-500 sm:block">
                Organisez vos séances d'accompagnement.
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

        {/* Contenu de la page */}
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          {/* Introduction */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-medium text-green-700">
                Espace expert / Rendez-vous
              </p>
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                Vos rendez-vous
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Consultez et gérez vos demandes d'accompagnement.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-green-100 bg-white px-4 py-3 text-sm text-[#17613D]">
              <CalendarCheck size={19} />
              <span className="font-medium">
                {appointments.length} rendez-vous enregistrés
              </span>
            </div>
          </div>

          {/* Cartes statistiques */}
          <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">En attente</p>
                  <h3 className="mt-2 text-3xl font-bold text-gray-900">
                    {pendingCount.toString().padStart(2, "0")}
                  </h3>
                </div>
                <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                  <Clock size={23} />
                </div>
              </div>
              <p className="mt-4 text-xs text-gray-500">Demandes à traiter</p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Confirmés</p>
                  <h3 className="mt-2 text-3xl font-bold text-gray-900">
                    {confirmedCount.toString().padStart(2, "0")}
                  </h3>
                </div>
                <div className="rounded-xl bg-green-50 p-3 text-green-700">
                  <CheckCircle2 size={23} />
                </div>
              </div>
              <p className="mt-4 text-xs text-gray-500">Rendez-vous acceptés</p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Terminés</p>
                  <h3 className="mt-2 text-3xl font-bold text-gray-900">
                    {completedCount.toString().padStart(2, "0")}
                  </h3>
                </div>
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <CalendarCheck size={23} />
                </div>
              </div>
              <p className="mt-4 text-xs text-gray-500">Séances réalisées</p>
            </div>
          </div>

          {/* Liste des rendez-vous */}
          <section className="rounded-2xl border border-gray-100 bg-white shadow-sm">
            {/* En-tête et recherche */}
            <div className="flex flex-col gap-5 border-b border-gray-100 p-5 sm:p-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Liste des rendez-vous
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Retrouvez les demandes de vos bénéficiaires.
                </p>
              </div>

              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                {/* Recherche par nom ou sujet */}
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

                {/* Filtres par statut */}
                <div className="flex flex-wrap gap-2">
                  {["Tous", "En attente", "Confirmé", "Terminé", "Refusé"].map(
                    (status) => (
                      <button
                        key={status}
                        onClick={() => setFilter(status)}
                        className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                          filter === status
                            ? "bg-[#17613D] text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {status}
                      </button>
                    ),
                  )}
                </div>
              </div>
            </div>

            {/* Cartes de rendez-vous */}
            <div className="divide-y divide-gray-100">
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="flex flex-col gap-5 p-5 transition hover:bg-gray-50/70 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E3F0E7] font-bold text-[#17613D]">
                        {appointment.name
                          .split(" ")
                          .map((word) => word[0])
                          .slice(0, 2)
                          .join("")}
                      </div>

                      <div>
                        <h3 className="font-bold text-gray-900">
                          {appointment.name}
                        </h3>
                        <p className="mt-1 text-sm text-gray-600">
                          {appointment.subject}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">
                          <span className="flex items-center gap-1.5">
                            <CalendarDays size={14} />
                            {appointment.date}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock size={14} />
                            {appointment.time}
                          </span>
                          <span>{appointment.type}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                      {/* Badge indiquant le statut */}
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          appointment.status === "Confirmé"
                            ? "bg-green-50 text-green-700"
                            : appointment.status === "En attente"
                              ? "bg-orange-50 text-orange-700"
                              : appointment.status === "Refusé"
                                ? "bg-red-50 text-red-700"
                                : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        {appointment.status}
                      </span>

                      {/* Actions disponibles pour les demandes en attente */}
                      {appointment.status === "En attente" && (
                        <>
                          <button
                            onClick={() =>
                              updateStatus(appointment.id, "Confirmé")
                            }
                            className="flex items-center gap-1.5 rounded-lg bg-[#17613D] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#104A2D]"
                          >
                            <CheckCircle2 size={15} />
                            Accepter
                          </button>

                          <button
                            onClick={() =>
                              updateStatus(appointment.id, "Refusé")
                            }
                            className="flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                          >
                            <XCircle size={15} />
                            Refuser
                          </button>
                        </>
                      )}

                      {appointment.status === "Confirmé" && (
                        <button
                          onClick={() =>
                            updateStatus(appointment.id, "Terminé")
                          }
                          className="rounded-lg border border-green-200 px-3 py-2 text-xs font-semibold text-green-700 transition hover:bg-green-50"
                        >
                          Marquer terminé
                        </button>
                      )}

                      <ChevronRight
                        size={18}
                        className="hidden text-gray-400 sm:block"
                      />
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-5 py-16 text-center">
                  <CalendarDays size={35} className="mx-auto text-gray-300" />
                  <h3 className="mt-4 font-semibold text-gray-800">
                    Aucun rendez-vous trouvé
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Essayez un autre filtre ou une autre recherche.
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Note sur les données de démonstration */}
          <p className="mt-5 text-xs leading-5 text-gray-400">
            Les rendez-vous affichés sont des exemples de démonstration. Les
            modifications sont temporaires et seront perdues au rechargement de
            la page.
          </p>
        </div>
      </main>
    </div>
  );
}

export default ExpertAppointments;
