
// Importation de useState pour gérer les champs interactifs.
import { useState } from "react";

// Importation des icônes depuis Lucide React.
import {
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  BriefcaseBusiness,
} from "lucide-react";

// Importation de Link pour naviguer entre les pages.
import { Link } from "react-router-dom";

// Déclaration du composant Register.
function Register() {
  // Contrôle l'affichage du mot de passe.
  const [showPassword, setShowPassword] = useState(false);

  // Contrôle l'affichage de la confirmation du mot de passe.
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4 md:p-8">

      {/* Conteneur principal de la page d'inscription. */}
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* PARTIE GAUCHE : PRÉSENTATION DE NEXORA. */}
        <section className="hidden md:flex flex-col justify-between bg-gradient-to-br from-green-950 via-green-900 to-green-800 p-12 text-white">

          {/* Logo de NEXORA avec un lien vers l'accueil. */}
          <Link to="/" className="flex items-center gap-3 w-fit">
            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center">
              <span className="text-3xl font-extrabold text-green-900">N</span>
            </div>

            <span className="text-2xl font-extrabold tracking-wide">
              NEXORA
            </span>
          </Link>

          {/* Présentation et promesse de la plateforme. */}
          <div className="max-w-md">
            <span className="inline-block rounded-full border border-green-300/30 bg-white/10 px-4 py-2 text-sm text-green-100">
              Votre avenir commence aujourd'hui.
            </span>

            <h1 className="mt-8 text-4xl lg:text-5xl font-bold leading-tight">
              Donnez vie à vos ambitions.
              <span className="block text-green-300">
                Construisez votre avenir.
              </span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-green-100/80">
              Rejoignez NEXORA pour préparer votre retraite,
              explorer des opportunités entrepreneuriales et
              développer vos projets avec l'intelligence artificielle
              et l'expertise humaine.
            </p>

            {/* Phrase de positionnement de la plateforme. */}
            <div className="mt-10 flex items-center gap-3 text-sm font-medium text-green-200">
              <span className="h-1 w-10 rounded-full bg-green-300"></span>
              Entreprendre. Préparer. Développer.
            </div>
          </div>

          {/* Pied de page de la présentation. */}
          <p className="text-sm text-green-200/70">
            © 2026 NEXORA. Tous droits réservés.
          </p>
        </section>

        {/* PARTIE DROITE : FORMULAIRE D'INSCRIPTION. */}
        <section className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">

          {/* Logo visible sur les petits écrans. */}
          <Link to="/" className="flex items-center gap-2 mb-10 md:hidden">
            <div className="w-10 h-10 rounded-xl bg-green-900 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">N</span>
            </div>

            <span className="text-xl font-extrabold text-green-950">
              NEXORA
            </span>
          </Link>

          {/* Introduction du formulaire. */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-green-700">
              Rejoignez notre communauté
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              Créez votre compte
            </h2>

            <p className="mt-3 text-gray-500">
              Quelques informations suffisent pour commencer votre parcours avec NEXORA.
            </p>
          </div>

          {/* Formulaire d'inscription provisoire. */}
          <form
            className="mt-8 space-y-5"
            onSubmit={(event) => event.preventDefault()}
          >

            {/* Champ nom complet. */}
            <div>
              <label
                htmlFor="fullname"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Nom complet
              </label>

              <div className="relative">
                <UserRound
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="fullname"
                  type="text"
                  placeholder="Ex. : Jean Dupont"
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-gray-800 outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                />
              </div>
            </div>

            {/* Champ adresse e-mail. */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Adresse e-mail
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="email"
                  type="email"
                  placeholder="exemple@email.com"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-gray-800 outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                />
              </div>
            </div>

            {/* Champ numéro de téléphone. */}
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Numéro de téléphone
              </label>

              <div className="relative">
                <Phone
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="phone"
                  type="tel"
                  placeholder="+228 90 00 00 00"
                  autoComplete="tel"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-gray-800 outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                />
              </div>
            </div>

            {/* Choix de la situation professionnelle. */}
            <div>
              <label
                htmlFor="profile"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Votre situation professionnelle
              </label>

              <div className="relative">
                <BriefcaseBusiness
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <select
                  id="profile"
                  required
                  defaultValue=""
                  className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-gray-700 outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                >
                  <option value="" disabled>
                    Sélectionnez votre situation
                  </option>

                  <option value="actif">
                    Fonctionnaire actif
                  </option>

                  <option value="retraite">
                    Fonctionnaire retraité
                  </option>
                </select>
              </div>
            </div>

            {/* Champ mot de passe. */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Mot de passe
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Créez un mot de passe"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-gray-800 outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                />

                {/* Bouton pour afficher ou masquer le mot de passe. */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-800"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <p className="mt-2 text-xs text-gray-400">
                Utilisez au moins 8 caractères.
              </p>
            </div>

            {/* Confirmation du mot de passe. */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Confirmer le mot de passe
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirmez votre mot de passe"
                  autoComplete="new-password"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-gray-800 outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                />

                {/* Bouton pour afficher ou masquer la confirmation. */}
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-800"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Bouton de création de compte : inscription réelle à connecter plus tard. */}
            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-green-800 py-4 font-semibold text-white shadow-lg shadow-green-900/20 transition hover:-translate-y-0.5 hover:bg-green-900"
            >
              Créer mon compte

              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </form>

          {/* Lien vers la page de connexion. */}
          <p className="mt-7 text-center text-sm text-gray-500">
            Vous avez déjà un compte ?{" "}
            <Link
              to="/login"
              className="font-bold text-green-800 hover:text-green-950"
            >
              Se connecter
            </Link>
          </p>

          {/* Retour vers la page d'accueil. */}
          <Link
            to="/"
            className="mt-6 text-center text-sm font-medium text-gray-400 transition hover:text-green-800"
          >
            ← Retour à l'accueil
          </Link>

        </section>
      </div>
    </main>
  );
}

// Exportation du composant Register.
export default Register;

