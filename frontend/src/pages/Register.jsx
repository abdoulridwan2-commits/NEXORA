import { useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  // Contrôle l'affichage des deux mots de passe.
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Stocke les informations saisies dans le formulaire.
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    profile: "",
    password: "",
    confirmPassword: "",
  });

  // Gère les messages de validation.
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();

  // Met à jour le champ modifié sans effacer les autres.
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  }

  // Vérifie et traite le formulaire.
  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (formData.password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Les deux mots de passe ne correspondent pas.");
      return;
    }

    // Prépare les données sans la confirmation du mot de passe.
    const accountData = {
      fullname: formData.fullname.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      profile: formData.profile,
    };

    // Démonstration uniquement : aucune inscription réelle n'est effectuée.
    console.log("Données du formulaire à transmettre à l'API :", accountData);

    setSuccess(true);
  }

  // Après le message de confirmation, l'utilisateur peut se connecter.
  function goToLogin() {
    navigate("/login");
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">
        {/* PARTIE GAUCHE : PRÉSENTATION DE NEXORA */}
        <section className="hidden md:flex flex-col justify-between bg-gradient-to-br from-green-950 via-green-900 to-green-800 p-12 text-white">
          <Link to="/" className="flex items-center gap-3 w-fit">
            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center">
              <span className="text-3xl font-extrabold text-green-900">N</span>
            </div>
            <span className="text-2xl font-extrabold tracking-wide">
              NEXORA
            </span>
          </Link>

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
              Rejoignez NEXORA pour préparer votre retraite, explorer des
              opportunités entrepreneuriales et développer vos projets grâce à
              l'intelligence artificielle et à l'expertise humaine.
            </p>

            <div className="mt-10 flex items-center gap-3 text-sm font-medium text-green-200">
              <span className="h-1 w-10 rounded-full bg-green-300"></span>
              Entreprendre. Préparer. Développer.
            </div>
          </div>

          <p className="text-sm text-green-200/70">
            © 2026 NEXORA. Tous droits réservés.
          </p>
        </section>

        {/* PARTIE DROITE : FORMULAIRE */}
        <section className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
          <Link to="/" className="flex items-center gap-2 mb-10 md:hidden">
            <div className="w-10 h-10 rounded-xl bg-green-900 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">N</span>
            </div>
            <span className="text-xl font-extrabold text-green-950">
              NEXORA
            </span>
          </Link>

          {success ? (
            /* ÉCRAN DE CONFIRMATION */
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
                <CheckCircle2 size={34} />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-gray-900">
                Formulaire validé !
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Merci {formData.fullname}. Les informations de votre formulaire
                ont été vérifiées côté navigateur.
              </p>

              <p className="mt-3 text-xs leading-5 text-gray-400">
                Votre compte n'est pas encore créé. L'enregistrement sera
                connecté au backend NEXORA ultérieurement.
              </p>

              <button
                type="button"
                onClick={goToLogin}
                className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-green-800 py-4 font-semibold text-white transition hover:bg-green-900"
              >
                Aller à la connexion
                <ArrowRight size={19} />
              </button>
            </div>
          ) : (
            <>
              <div>
                <span className="text-sm font-semibold uppercase tracking-wider text-green-700">
                  Rejoignez notre communauté
                </span>

                <h2 className="mt-3 text-3xl font-bold text-gray-900">
                  Créez votre compte
                </h2>

                <p className="mt-3 text-gray-500">
                  Quelques informations suffisent pour commencer votre parcours
                  avec NEXORA.
                </p>
              </div>

              <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                {/* NOM COMPLET */}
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
                      name="fullname"
                      type="text"
                      placeholder="Ex. : Jean Dupont"
                      autoComplete="name"
                      value={formData.fullname}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-gray-800 outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                    />
                  </div>
                </div>

                {/* EMAIL */}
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
                      name="email"
                      type="email"
                      placeholder="exemple@email.com"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-gray-800 outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                    />
                  </div>
                </div>

                {/* TELEPHONE */}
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
                      name="phone"
                      type="tel"
                      placeholder="+228 90 00 00 00"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-gray-800 outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                    />
                  </div>
                </div>

                {/* SITUATION PROFESSIONNELLE */}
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
                      name="profile"
                      value={formData.profile}
                      onChange={handleChange}
                      required
                      className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-gray-700 outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                    >
                      <option value="">Sélectionnez votre situation</option>
                      <option value="actif">Fonctionnaire actif</option>
                      <option value="retraite">Fonctionnaire retraité</option>
                    </select>
                  </div>
                </div>

                {/* MOT DE PASSE */}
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
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Créez un mot de passe"
                      autoComplete="new-password"
                      minLength={8}
                      value={formData.password}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-gray-800 outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                    />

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

                  <p className="mt-2 text-xs text-gray-400">
                    Utilisez au moins 8 caractères.
                  </p>
                </div>

                {/* CONFIRMATION DU MOT DE PASSE */}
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
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirmez votre mot de passe"
                      autoComplete="new-password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-gray-800 outline-none transition focus:border-green-700 focus:bg-white focus:ring-4 focus:ring-green-700/10"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      aria-label={
                        showConfirmPassword
                          ? "Masquer la confirmation"
                          : "Afficher la confirmation"
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-800"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>
                  </div>
                </div>

                {/* MESSAGE D'ERREUR */}
                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                  >
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    {error}
                  </div>
                )}

                {/* BOUTON DE SOUMISSION */}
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

              <p className="mt-7 text-center text-sm text-gray-500">
                Vous avez déjà un compte ?{" "}
                <Link
                  to="/login"
                  className="font-bold text-green-800 hover:text-green-950"
                >
                  Se connecter
                </Link>
              </p>

              <Link
                to="/"
                className="mt-6 text-center text-sm font-medium text-gray-400 transition hover:text-green-800"
              >
                ← Retour à l'accueil
              </Link>
            </>
          )}
        </section>
      </div>
    </main>
  );
}

export default Register;
