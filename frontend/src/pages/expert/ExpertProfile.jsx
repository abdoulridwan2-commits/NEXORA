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
  Camera,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  GraduationCap,
  Pencil,
  Save,
  ArrowLeft,
} from "lucide-react";

// Navigation commune à l'espace expert.
const navigation = [
  {
    label: "Tableau de bord",
    icon: LayoutDashboard,
    path: "/expert/dashboard",
  },
  {
    label: "Mon profil expert",
    icon: UserRound,
    path: "/expert/profile",
  },
  {
    label: "Mes rendez-vous",
    icon: CalendarDays,
    path: "/expert/appointments",
  },
  {
    label: "Mes bénéficiaires",
    icon: Users,
    path: "/expert/beneficiaries",
  },
  {
    label: "Messagerie",
    icon: MessageCircle,
    path: "/expert/messages",
  },
];

function ExpertProfile() {
  // Contrôle l'ouverture du menu sur mobile.
  const [menuOpen, setMenuOpen] = useState(false);

  // Permet de connaître la page actuellement visitée.
  const location = useLocation();

  // Contrôle le mode édition du profil.
  const [isEditing, setIsEditing] = useState(false);

  // Informations provisoires de l'expert.
  const [profile, setProfile] = useState({
    firstName: "Expert",
    lastName: "NEXORA",
    email: "expert@nexora.tg",
    phone: "+228 90 00 00 00",
    city: "Lomé, Togo",
    domain: "Entrepreneuriat",
    specialties: "Création d'entreprise, gestion de projet",
    experience: "5 ans",
    education: "Formation en gestion et entrepreneuriat",
    biography:
      "Je suis un professionnel engagé dans l'accompagnement des entrepreneurs. J'aide les porteurs de projets à structurer leurs idées et à développer leurs activités.",
  });

  // Met à jour les informations lorsqu'un champ est modifié.
  function handleChange(event) {
    const { name, value } = event.target;

    setProfile((previousProfile) => ({
      ...previousProfile,
      [name]: value,
    }));
  }

  // Enregistre les modifications dans l'état local.
  function handleSave() {
    setIsEditing(false);
  }

  return (
    <div className="min-h-screen bg-[#f5f7f5] text-[#183b2b]">
      {/* BARRE LATÉRALE */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo et identité NEXORA */}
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

        {/* Liens de navigation */}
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

          {/* Préférences et déconnexion */}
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

        {/* Carte de présentation */}
        <div className="m-5 rounded-2xl bg-[#174b35] p-5 text-white">
          <BriefcaseBusiness size={24} />

          <h3 className="mt-3 font-semibold">Votre expertise compte.</h3>

          <p className="mt-2 text-xs leading-5 text-white/70">
            Mettez votre expérience au service des bénéficiaires de NEXORA.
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

      {/* CONTENU PRINCIPAL */}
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
              <h2 className="font-semibold">Mon profil expert</h2>

              <p className="hidden text-xs text-gray-400 sm:block">
                Gérez vos informations professionnelles.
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
            </Link>

            <div className="flex items-center gap-3 border-l border-gray-100 pl-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e5efe8] font-bold text-[#174b35]">
                EX
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-gray-800">
                  {profile.firstName} {profile.lastName}
                </p>

                <p className="text-xs text-gray-400">Compte expert</p>
              </div>
            </div>
          </div>
        </header>

        {/* Corps de la page */}
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          {/* Retour au tableau de bord */}
          <Link
            to="/expert/dashboard"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#174b35]"
          >
            <ArrowLeft size={17} />
            Retour au tableau de bord
          </Link>

          {/* Introduction */}
          <section className="mb-8">
            <p className="mb-2 text-sm font-medium text-[#42815d]">
              ESPACE PROFESSIONNEL
            </p>

            <h1 className="text-2xl font-bold sm:text-3xl">
              Mon profil expert
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Présentez votre expérience et vos compétences aux bénéficiaires.
            </p>
          </section>

          {/* CARTE IDENTITÉ */}
          <section className="mb-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-5">
                {/* Photo provisoire */}
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-[#e5efe8] text-3xl font-bold text-[#174b35]">
                  {profile.firstName.charAt(0)}
                  {profile.lastName.charAt(0)}

                  <button
                    type="button"
                    aria-label="Modifier la photo"
                    className="absolute -bottom-2 -right-2 rounded-full bg-[#174b35] p-2 text-white shadow-md hover:bg-green-900"
                    title="Photo de profil bientôt disponible"
                  >
                    <Camera size={16} />
                  </button>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {profile.firstName} {profile.lastName}
                  </h2>

                  <p className="mt-1 text-sm text-[#42815d]">
                    {profile.domain}
                  </p>

                  <span className="mt-3 inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                    Espace expert
                  </span>
                </div>
              </div>

              {/* Bouton de modification */}
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#174b35] px-5 py-3 text-sm font-semibold text-[#174b35] transition hover:bg-[#e9f2ec]"
              >
                <Pencil size={17} />
                {isEditing ? "Annuler" : "Modifier mon profil"}
              </button>
            </div>
          </section>

          {/* INFORMATIONS PROFESSIONNELLES */}
          <section className="grid gap-6 xl:grid-cols-3">
            {/* Formulaire principal */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Informations professionnelles
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Vos informations et votre parcours.
                  </p>
                </div>

                <BriefcaseBusiness className="text-[#42815d]" size={23} />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Prénom */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Prénom
                  </label>

                  <input
                    type="text"
                    name="firstName"
                    value={profile.firstName}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-green-700 disabled:cursor-not-allowed disabled:opacity-80"
                  />
                </div>

                {/* Nom */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Nom
                  </label>

                  <input
                    type="text"
                    name="lastName"
                    value={profile.lastName}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-green-700 disabled:cursor-not-allowed disabled:opacity-80"
                  />
                </div>

                {/* Domaine */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Domaine d'expertise
                  </label>

                  <input
                    type="text"
                    name="domain"
                    value={profile.domain}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-green-700 disabled:cursor-not-allowed disabled:opacity-80"
                  />
                </div>

                {/* Expérience */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Expérience professionnelle
                  </label>

                  <input
                    type="text"
                    name="experience"
                    value={profile.experience}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-green-700 disabled:cursor-not-allowed disabled:opacity-80"
                  />
                </div>

                {/* Spécialités */}
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Spécialités
                  </label>

                  <input
                    type="text"
                    name="specialties"
                    value={profile.specialties}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-green-700 disabled:cursor-not-allowed disabled:opacity-80"
                  />
                </div>

                {/* Formation */}
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Formation et diplômes
                  </label>

                  <input
                    type="text"
                    name="education"
                    value={profile.education}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-green-700 disabled:cursor-not-allowed disabled:opacity-80"
                  />
                </div>

                {/* Présentation */}
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Présentation professionnelle
                  </label>

                  <textarea
                    name="biography"
                    rows={5}
                    value={profile.biography}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm leading-6 outline-none focus:border-green-700 disabled:cursor-not-allowed disabled:opacity-80"
                  />
                </div>
              </div>

              {/* Bouton d'enregistrement */}
              {isEditing && (
                <div className="mt-7 flex justify-end">
                  <button
                    onClick={handleSave}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#174b35] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-green-900"
                  >
                    <Save size={17} />
                    Enregistrer les modifications
                  </button>
                </div>
              )}
            </div>

            {/* COORDONNÉES */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-gray-900">Coordonnées</h2>

                <p className="mt-1 text-sm text-gray-500">
                  Vos moyens de contact.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-[#e9f2ec] p-3 text-[#246b45]">
                      <Mail size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-gray-400">Adresse e-mail</p>

                      <p className="mt-1 break-all text-sm font-medium text-gray-800">
                        {profile.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-[#e9f2ec] p-3 text-[#246b45]">
                      <Phone size={19} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Téléphone</p>

                      <p className="mt-1 text-sm font-medium text-gray-800">
                        {profile.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-[#e9f2ec] p-3 text-[#246b45]">
                      <MapPin size={19} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Localisation</p>

                      <p className="mt-1 text-sm font-medium text-gray-800">
                        {profile.city}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-6 rounded-xl bg-orange-50 p-3 text-xs leading-5 text-orange-700">
                  La modification des coordonnées sera disponible dans une
                  prochaine version.
                </p>
              </div>

              {/* Carte de présentation */}
              <div className="rounded-2xl bg-[#174b35] p-6 text-white">
                <GraduationCap size={27} />

                <h3 className="mt-4 text-lg font-bold">
                  Valorisez votre expertise.
                </h3>

                <p className="mt-2 text-sm leading-6 text-white/75">
                  Un profil professionnel complet aidera les bénéficiaires à
                  mieux connaître votre parcours et vos compétences.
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

export default ExpertProfile;
