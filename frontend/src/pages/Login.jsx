function Login() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16">
      {/* Conteneur principal de la page */}
      <div className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-lg">
        {/* Identité de la plateforme */}
        <h1 className="text-3xl font-bold text-green-800">NEXORA</h1>

        {/* Titre et introduction */}
        <h2 className="mt-6 text-2xl font-bold text-gray-900">
          Heureux de vous revoir !
        </h2>

        <p className="mt-2 text-gray-600">
          Connectez-vous à votre espace personnel.
        </p>

        {/* Formulaire de connexion provisoire */}
        <form className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Adresse e-mail
            </label>
            <input
              type="email"
              placeholder="exemple@email.com"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="Votre mot de passe"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700"
            />
          </div>

          {/* Bouton de connexion visuel : l'authentification sera ajoutée plus tard */}
          <button
            type="button"
            className="w-full rounded-lg bg-green-700 py-3 font-semibold text-white transition hover:bg-green-800"
          >
            Se connecter
          </button>
        </form>
      </div>
    </main>
  );
}

export default Login;
