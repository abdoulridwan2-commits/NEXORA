// useState permet de gérer les données du formulaire.
import { useState } from "react";

// Importation des icônes depuis Lucide React.
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ArrowRight,
  UserRound,
  BriefcaseBusiness,
} from "lucide-react";

// Link permet de naviguer entre les pages.
// useNavigate permet de rediriger après la connexion.
import { Link, useNavigate } from "react-router-dom";

// Déclaration du composant Login.
function Login() {
  // Gère l'affichage ou le masquage du mot de passe.
  const [showPassword, setShowPassword] = useState(false);

  // Stocke l'adresse e-mail saisie.
  const [email, setEmail] = useState("");

  // Stocke le mot de passe saisi.
  const [password, setPassword] = useState("");

  // Stocke le type de profil sélectionné.
  const [role, setRole] = useState("user");

  // Permet de changer de page après la soumission du formulaire.
  const navigate = useNavigate();

  // Cette fonction sera exécutée lorsque l'utilisateur soumet le formulaire.
  function handleSubmit(event) {
    // Empêche le rechargement automatique de la page.
    event.preventDefault();

    // Vérifie le profil choisi et redirige vers le bon espace.
    if (role === "expert") {
      navigate("/expert/dashboard");
    } else {
      navigate("/dashboard");
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4 md:p-8">
      {/* Conteneur principal de la page de connexion. */}
      <div className="w-full max-w-6xl min-h-[650px] bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">
        {/* PARTIE GAUCHE : IDENTITÉ ET PRÉSENTATION DE NEXORA. */}
        <section className="hidden md:flex flex-col justify-between bg-gradient-to-br from-green-950 via-green-900 to-green-800 p-12 text-white">
          {/* Logo de NEXORA. */}
          <Link to="/" className="flex items-center gap-3 w-fit">
            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center">
              <span className="text-3xl font-extrabold text-green-900">N</span>
            </div>

            <span className="text-2xl font-extrabold tracking-wide">
              NEXORA
            </span>
          </Link>

          {/* Message principal de la plateforme. */}
          <div className="max-w-md">
            <span className="inline-block rounded-full border border-green-300/30 bg-white/10 px-4 py-2 text-sm text-green-100">
              Votre avenir commence aujourd'hui.
            </span>

            <h1 className="mt-8 text-4xl lg:text-5xl font-bold leading-tight">
              Préparez votre avenir.
              <span className="block text-green-300">
                Construisez vos projets.
              </span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-green-100/80">
              NEXORA vous accompagne dans la préparation de votre retraite, la
              création d'entreprise et le développement de vos projets grâce à
              l'intelligence artificielle et à l'expertise humaine.
            </p>

            {/* Phrase de positionnement de la plateforme. */}
            <div className="mt-10 flex items-center gap-3 text-sm font-medium text-green-200">
              <span className="h-1 w-10 rounded-full bg-green-300"></span>
              Entreprendre. Préparer. Développer.
            </div>
          </div>

          {/* Pied de page de la partie gauche. */}
          <p className="text-sm text-green-200/70">
            © 2026 NEXORA. Tous droits réservés.
          </p>
        </section>

        {/* PARTIE DROITE : FORMULAIRE DE CONNEXION. */}
        <section className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
          {/* Logo visible également sur mobile. */}
          <Link to="/" className="flex items-center gap-2 mb-12 md:hidden">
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
              Votre espace personnel
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              Heureux de vous revoir !
            </h2>

            <p className="mt-3 text-gray-500">
              Connectez-vous pour accéder à votre espace NEXORA.
            </p>
          </div>

          {/* Formulaire de connexion. */}
          <form className="mt-9 space-y-6" onSubmit={handleSubmit}>
            {/* Sélection du type de profil. */}
            <div>
              <label className="mb-3 block text-sm font-semibold text-gray-700">
                Vous êtes :
              </label>

              <div className="grid grid-cols-2 gap-3">
                {/* Option Utilisateur. */}
                <button
                  type="button"
                  onClick={() => setRole("user")}
                  className={`flex items-center justify-center gap-2 rounded-xl border py-4 text-sm font-semibold transition ${
                    role === "user"
                      ? "border-green-800 bg-green-50 text-green-900 ring-2 ring-green-800/10"
                      : "border-gray-200 bg-white text-gray-500 hover:border-green-600"
                  }`}
                >
                  <UserRound size={19} />
                  Utilisateur
                </button>

                {/* Option Expert. */}
                <button
                  type="button"
                  onClick={() => setRole("expert")}
                  className={`flex items-center justify-center gap-2 rounded-xl border py-4 text-sm font-semibold transition ${
                    role === "expert"
                      ? "border-green-800 bg-green-50 text-green-900 ring-2 ring-green-800/10"
                      : "border-gray-200 bg-white text-gray-500 hover:border-green-600"
                  }`}
                >
                  <BriefcaseBusiness size={19} />
                  Expert
                </button>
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
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-4 pl-12 pr-4 text-gray-800 outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                />
              </div>
            </div>

            {/* Champ mot de passe. */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold text-gray-700"
                >
                  Mot de passe
                </label>

                {/* Lien provisoire de récupération du mot de passe. */}
                <button
                  type="button"
                  className="text-sm font-semibold text-green-700 hover:text-green-900"
                >
                  Mot de passe oublié ?
                </button>
              </div>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Entrez votre mot de passe"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-4 pl-12 pr-12 text-gray-800 outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                />

                {/* Bouton permettant d'afficher ou masquer le mot de passe. */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-800"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Bouton de connexion. */}
            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-green-800 py-4 font-semibold text-white shadow-lg shadow-green-900/20 transition hover:-translate-y-0.5 hover:bg-green-900"
            >
              Se connecter
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </form>

          {/* Lien vers la création d'un compte. */}
          <p className="mt-8 text-center text-sm text-gray-500">
            Vous n'avez pas encore de compte ?{" "}
            <Link
              to="/register"
              className="font-bold text-green-800 hover:text-green-950"
            >
              Créer un compte
            </Link>
          </p>

          {/* Retour vers la page d'accueil. */}
          <Link
            to="/"
            className="mt-8 text-center text-sm font-medium text-gray-400 transition hover:text-green-800"
          >
            ← Retour à l'accueil
          </Link>
        </section>
      </div>
    </main>
  );
}

// Exportation du composant Login.
export default Login;
