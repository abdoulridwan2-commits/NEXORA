function App() {
  return (
    <div className="min-h-screen bg-[#F5F8F5] text-gray-800">
      {/* Barre de navigation */}
      <header className="bg-white border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-green-800 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl font-bold">N</span>
            </div>
            <span className="text-2xl font-bold text-green-900">NEXORA</span>
          </div>

          {/* Liens */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#" className="hover:text-green-700">
              Accueil
            </a>
            <a href="#" className="hover:text-green-700">
              Nos services
            </a>
            <a href="#" className="hover:text-green-700">
              Opportunités
            </a>
            <a href="#" className="hover:text-green-700">
              À propos
            </a>
          </div>

          {/* Boutons */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:block text-green-900 font-semibold">
              Connexion
            </button>
            <button className="bg-green-800 hover:bg-green-900 text-white px-5 py-3 rounded-xl font-semibold">
              Créer un compte
            </button>
          </div>
        </nav>
      </header>

      {/* Section principale */}
      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Texte principal */}
          <section>
            <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Votre avenir commence aujourd'hui
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-green-950 leading-tight mb-6">
              Préparez votre avenir.
              <span className="text-green-700">
                {" "}
                Entreprenez avec confiance.
              </span>
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              NEXORA accompagne les fonctionnaires actifs et retraités dans la
              préparation de leur retraite, la création d'entreprises et le
              développement de leurs projets.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-green-800 hover:bg-green-900 text-white px-7 py-4 rounded-xl font-semibold">
                Découvrir NEXORA
              </button>

              <button className="border border-green-800 text-green-900 hover:bg-green-50 px-7 py-4 rounded-xl font-semibold">
                En savoir plus
              </button>
            </div>
          </section>

          {/* Bloc visuel temporaire */}
          <section className="bg-green-900 rounded-3xl p-10 text-white min-h-[350px] flex flex-col justify-center">
            <div className="text-5xl mb-6">🌱</div>

            <h2 className="text-3xl font-bold mb-4">
              Votre expérience est un capital.
            </h2>

            <p className="text-green-100 leading-relaxed">
              Transformez vos compétences, vos idées et votre expérience en
              opportunités entrepreneuriales durables.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-2xl font-bold">IA</p>
                <p className="text-sm text-green-100">Assistant intelligent</p>
              </div>

              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-2xl font-bold">+ Experts</p>
                <p className="text-sm text-green-100">Accompagnement humain</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Pied de page */}
      <footer className="border-t border-gray-200 py-6 text-center text-gray-500 text-sm">
        © 2026 NEXORA — Entreprendre. Préparer. Développer.
      </footer>
    </div>
  );
}

export default App;
