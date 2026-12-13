
import { useState } from "react";

// Importation des icônes de la page profil.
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
} from "lucide-react";

function Profile() {
  // Ces états permettent de récupérer les informations saisies.
  const [formData, setFormData] = useState({
    firstName: "Ridwan",
    lastName: "Abdoulaye",
    email: "abdoulridwan2@gmail.com",
    phone: "",
    city: "",
    status: "active",
    administration: "",
    position: "",
    experience: "",
    objective: "both",
  });

  // Cette fonction met à jour le champ que l'utilisateur modifie.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Pour cette première version, les données restent dans le navigateur.
  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Votre profil a été enregistré dans cette démonstration !");
  };

  return (
    <div className="min-h-screen bg-[#f5f7f5] text-[#183b2b]">

      {/* En-tête de la page profil */}
      <header className="border-b border-gray-100 bg-white px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center gap-3">
          <a
            href="/dashboard"
            className="rounded-xl p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#174b35]"
          >
            <ArrowLeft size={21} />
          </a>

          <div>
            <h1 className="text-xl font-bold">Mon profil</h1>
            <p className="text-xs text-gray-400">
              Gérez vos informations personnelles et professionnelles.
            </p>
          </div>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8">

        {/* Présentation du profil */}
        <section className="mb-7 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            {/* Avatar de démonstration */}
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e9f2ec] text-2xl font-bold text-[#174b35]">
                RA
              </div>

              <button
                type="button"
                aria-label="Modifier la photo"
                className="absolute bottom-0 right-0 rounded-full border-2 border-white bg-[#174b35] p-2 text-white"
              >
                <Camera size={14} />
              </button>
            </div>

            <div className="text-center sm:text-left">
              <h2 className="text-lg font-bold">
                {formData.firstName} {formData.lastName}
              </h2>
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

        {/* Formulaire de modification du profil */}
        <form onSubmit={handleSubmit} className="space-y-7">

          {/* Informations personnelles */}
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

              {/* Champ prénom */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-600">
                  Prénom
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Votre prénom"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#3b9463] focus:ring-2 focus:ring-[#3b9463]/10"
                />
              </div>

              {/* Champ nom */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-600">
                  Nom
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Votre nom"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#3b9463] focus:ring-2 focus:ring-[#3b9463]/10"
                />
              </div>

              {/* Champ adresse email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-600">
                  Adresse email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="exemple@email.com"
                    className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#3b9463] focus:ring-2 focus:ring-[#3b9463]/10"
                  />
                </div>
              </div>

              {/* Champ téléphone */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-600">
                  Téléphone
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+228 XX XX XX XX"
                    className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#3b9463] focus:ring-2 focus:ring-[#3b9463]/10"
                  />
                </div>
              </div>

              {/* Champ ville */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-gray-600">
                  Ville de résidence
                </label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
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

          {/* Situation professionnelle */}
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

            {/* Choix entre fonctionnaire actif et retraité */}
            <div className="mb-5">
              <label className="mb-2 block text-sm font-medium text-gray-600">
                Votre situation actuelle
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#3b9463]"
              >
                <option value="active">Fonctionnaire en activité</option>
                <option value="retired">Fonctionnaire retraité</option>
              </select>
            </div>

            {/* Informations complémentaires pour les fonctionnaires actifs */}
            {formData.status === "active" && (
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Administration ou ministère
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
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
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Poste ou fonction
                  </label>
                  <input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    placeholder="Votre fonction"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#3b9463]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-600">
                    Années de service
                  </label>
                  <div className="relative">
                    <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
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

            {/* Message spécifique aux retraités */}
            {formData.status === "retired" && (
              <div className="rounded-xl bg-[#f5f8f5] p-4 text-sm leading-6 text-gray-600">
                Vous pouvez compléter vos informations pour bénéficier
                d'un accompagnement adapté à votre situation de retraité.
              </div>
            )}
          </section>

          {/* Objectifs de l'utilisateur */}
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

            {/* Sélection de l'objectif principal */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-600">
                Mon objectif
              </label>

              <select
                name="objective"
                value={formData.objective}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#3b9463]"
              >
                <option value="retirement">
                  Préparer ma retraite
                </option>
                <option value="entrepreneurship">
                  Créer ou développer une entreprise
                </option>
                <option value="both">
                  Préparer ma retraite et entreprendre
                </option>
              </select>
            </div>
          </section>

          {/* Boutons d'action du formulaire */}
          <div className="flex flex-col justify-end gap-3 sm:flex-row">
            <a
              href="/dashboard"
              className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-center text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
            >
              Annuler
            </a>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174b35] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#103b29]"
            >
              <Save size={18} />
              Enregistrer mon profil
            </button>
          </div>
        </form>

        {/* Pied de page */}
        <footer className="py-8 text-center text-xs text-gray-400">
          © 2026 NEXORA. Tous droits réservés.
        </footer>
      </main>
    </div>
  );
}

export default Profile;
