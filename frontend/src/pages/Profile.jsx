import { useState } from "react";

import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Save,
  ArrowLeft,
  Camera,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { Link } from "react-router-dom";

import { getCurrentUser, getUserProfile, saveUserProfile } from "../utils/auth";

// Informations initiales : aucune identité personnelle n'est prédéfinie.
const initialFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  city: "",
  status: "active",
  administration: "",
  position: "",
  experience: "",
  objective: "both",
};

function Profile() {
  // Récupération du compte actuellement connecté.
  const [formData, setFormData] = useState(() => {
    const user = getCurrentUser();

    // Si aucun utilisateur n'est connecté, on utilise des champs vides.
    if (!user) {
      return initialFormData;
    }

    // Récupération du profil personnel de cet utilisateur.
    const savedProfile = getUserProfile();

    // Si le profil existe déjà, on le recharge.
    if (savedProfile) {
      return {
        ...initialFormData,
        ...savedProfile,
        email: user.email,
      };
    }

    // Première ouverture du profil : récupération des données du compte.
    const nameParts = (user.fullname || "").trim().split(/\s+/);

    return {
      ...initialFormData,
      firstName: nameParts[0] || "",
      lastName: nameParts.slice(1).join(" "),
      email: user.email || "",
      phone: user.phone || "",
      status: user.profile === "retraite" ? "retired" : "active",
    };
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Met à jour les champs du formulaire.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setSuccess("");
    setError("");
  };

  // Enregistrement du profil de l'utilisateur connecté.
  const handleSubmit = (event) => {
    event.preventDefault();

    setSuccess("");
    setError("");

    const user = getCurrentUser();

    if (!user) {
      setError("Vous devez être connecté pour modifier votre profil.");
      return;
    }

    // Vérification des champs obligatoires.
    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.email.trim()
    ) {
      setError(
        "Veuillez renseigner votre prénom, votre nom et votre adresse e-mail.",
      );
      return;
    }

    // L'adresse e-mail du profil doit correspondre au compte connecté.
    if (formData.email.trim().toLowerCase() !== user.email.toLowerCase()) {
      setError(
        "L'adresse e-mail du profil doit correspondre à celle de votre compte.",
      );
      return;
    }

    // Vérification du format de l'adresse e-mail.
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      setError("Veuillez saisir une adresse e-mail valide.");
      return;
    }

    // Vérification des années de service.
    if (
      formData.status === "active" &&
      formData.experience !== "" &&
      Number(formData.experience) < 0
    ) {
      setError("Le nombre d'années de service ne peut pas être négatif.");
      return;
    }

    try {
      // On conserve toujours l'adresse e-mail du compte connecté.
      const profileToSave = {
        ...formData,
        email: user.email,
      };

      saveUserProfile(profileToSave);

      setFormData(profileToSave);
      setSuccess("Votre profil a été enregistré avec succès sur cet appareil.");
    } catch (saveError) {
      setError(
        saveError.message ||
          "Impossible d'enregistrer votre profil dans le navigateur.",
      );
    }
  };

  // Création automatique des initiales.
  const initials =
    `${formData.firstName.trim().charAt(0)}${formData.lastName.trim().charAt(0)}`.toUpperCase();

  // Préparation du nom complet.
  const fullName = `${formData.firstName} ${formData.lastName}`.trim();

  return (
    <div className="min-h-screen bg-[#f5f7f5] text-[#183b2b]">
      {/* EN-TÊTE */}
      <header className="border-b border-gray-100 bg-white px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center gap-3">
          <Link
            to="/dashboard"
            aria-label="Retour au tableau de bord"
            className="rounded-xl p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#174b35]"
          >
            <ArrowLeft size={21} />
          </Link>

          <div>
            <h1 className="text-xl font-bold">Mon profil</h1>
            <p className="text-xs text-gray-400">
              Gérez vos informations personnelles et professionnelles.
            </p>
          </div>
        </div>
      </header>

      {/* CONTENU PRINCIPAL */}
      <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
        {/* PRÉSENTATION DU PROFIL */}
        <section className="mb-7 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e9f2ec] text-2xl font-bold text-[#174b35]">
                {initials || "N"}
              </div>

              <button
                type="button"
                aria-label="Modifier la photo"
                title="La modification de photo sera disponible ultérieurement"
                className="absolute bottom-0 right-0 rounded-full border-2 border-white bg-[#174b35] p-2 text-white"
              >
                <Camera size={14} />
              </button>
            </div>

            <div className="text-center sm:text-left">
              <h2 className="text-lg font-bold">{fullName || "Votre nom"}</h2>

              <p className="mt-1 text-sm text-gray-500">
                Membre de la communauté NEXORA
              </p>

              <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#e9f2ec] px-3 py-1 text-xs font-medium text-[#246b45]">
                <ShieldCheck size={14} />
                Profil utilisateur
              </span>
            </div>
          </div>
        </section>

        {/* FORMULAIRE */}
        <form onSubmit={handleSubmit} className="space-y-7">
          {/* INFORMATIONS PERSONNELLES */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e9f2ec] text-[#246b45]">
                <UserRound size={20} />
              </div>

              <div>
                <h2 className="font-bold">Informations personnelles</h2>
                <p className="text-xs text-gray-400">
                  Vos informations de base.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {/* PRÉNOM */}
              <div>
                <label
                  htmlFor="firstName"
                  className="mb-2 block text-sm font-medium text-gray-600"
                >
                  Prénom *
                </label>

                <input
                  id="firstName"
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Votre prénom"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#3b9463] focus:ring-2 focus:ring-[#3b9463]/10"
                />
              </div>

              {/* NOM */}
              <div>
                <label
                  htmlFor="lastName"
                  className="mb-2 block text-sm font-medium text-gray-600"
                >
                  Nom *
                </label>

                <input
                  id="lastName"
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Votre nom"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#3b9463] focus:ring-2 focus:ring-[#3b9463]/10"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-600"
                >
                  Adresse e-mail *
                </label>

                <div className="relative">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="exemple@email.com"
                    required
                    className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#3b9463] focus:ring-2 focus:ring-[#3b9463]/10"
                  />
                </div>
              </div>

              {/* TÉLÉPHONE */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-gray-600"
                >
                  Téléphone
                </label>

                <div className="relative">
                  <Phone
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+228 XX XX XX XX"
                    className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#3b9463] focus:ring-2 focus:ring-[#3b9463]/10"
                  />
                </div>
              </div>

              {/* VILLE */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="city"
                  className="mb-2 block text-sm font-medium text-gray-600"
                >
                  Ville de résidence
                </label>

                <div className="relative">
                  <MapPin
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />

                  <input
                    id="city"
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Exemple : Lomé"
                    className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#3b9463] focus:ring-2 focus:ring-[#3b9463]/10"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* SITUATION PROFESSIONNELLE */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <BriefcaseBusiness size={20} />
              </div>

              <div>
                <h2 className="font-bold">Situation professionnelle</h2>
                <p className="text-xs text-gray-400">
                  Précisez votre situation actuelle.
                </p>
              </div>
            </div>

            {/* STATUT */}
            <div className="mb-5">
              <label
                htmlFor="status"
                className="mb-2 block text-sm font-medium text-gray-600"
              >
                Votre situation actuelle
              </label>

              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#3b9463]"
              >
                <option value="active">Fonctionnaire en activité</option>
                <option value="retired">Fonctionnaire retraité</option>
              </select>
            </div>

            {/* CHAMPS POUR LES FONCTIONNAIRES ACTIFS */}
            {formData.status === "active" && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="administration"
                    className="mb-2 block text-sm font-medium text-gray-600"
                  >
                    Administration ou ministère
                  </label>

                  <div className="relative">
                    <Building2
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />

                    <input
                      id="administration"
                      type="text"
                      name="administration"
                      value={formData.administration}
                      onChange={handleChange}
                      placeholder="Votre administration"
                      className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-[#3b9463]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="position"
                    className="mb-2 block text-sm font-medium text-gray-600"
                  >
                    Poste ou fonction
                  </label>

                  <input
                    id="position"
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    placeholder="Votre fonction"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#3b9463]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="experience"
                    className="mb-2 block text-sm font-medium text-gray-600"
                  >
                    Années de service
                  </label>

                  <div className="relative">
                    <CalendarDays
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />

                    <input
                      id="experience"
                      type="number"
                      name="experience"
                      min="0"
                      value={formData.experience}
                      onChange={handleChange}
                      placeholder="Exemple : 15"
                      className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-[#3b9463]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* MESSAGE POUR LES RETRAITÉS */}
            {formData.status === "retired" && (
              <div className="rounded-xl bg-[#f5f8f5] p-4 text-sm leading-6 text-gray-600">
                Vous pouvez compléter vos informations pour bénéficier d'un
                accompagnement adapté à votre situation de retraité.
              </div>
            )}
          </section>

          {/* OBJECTIFS */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <BriefcaseBusiness size={20} />
              </div>

              <div>
                <h2 className="font-bold">Mes objectifs</h2>
                <p className="text-xs text-gray-400">
                  Que souhaitez-vous accomplir avec NEXORA ?
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="objective"
                className="mb-2 block text-sm font-medium text-gray-600"
              >
                Mon objectif
              </label>

              <select
                id="objective"
                name="objective"
                value={formData.objective}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#3b9463]"
              >
                <option value="retirement">Préparer ma retraite</option>
                <option value="entrepreneurship">
                  Créer ou développer une entreprise
                </option>
                <option value="both">
                  Préparer ma retraite et entreprendre
                </option>
              </select>
            </div>
          </section>

          {/* MESSAGES */}
          {success && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
            >
              <CheckCircle2 size={20} className="shrink-0" />
              <p>{success}</p>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle size={20} className="shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {/* BOUTONS */}
          <div className="flex flex-col justify-end gap-3 sm:flex-row">
            <Link
              to="/dashboard"
              className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-center text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
            >
              Annuler
            </Link>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174b35] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#103b29]"
            >
              <Save size={18} />
              Enregistrer mon profil
            </button>
          </div>
        </form>

        {/* PIED DE PAGE */}
        <footer className="py-8 text-center text-xs text-gray-400">
          © 2026 NEXORA. Tous droits réservés.
        </footer>
      </main>
    </div>
  );
}

export default Profile;
