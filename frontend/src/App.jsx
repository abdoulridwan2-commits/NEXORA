/*
  IMPORTATION DU COMPOSANT NAVBAR

  ./components/Navbar signifie que nous allons chercher
  le fichier Navbar.jsx dans le dossier components.
*/
import Navbar from "./components/Navbar";

/*
  App est le composant principal de notre application.
  C'est lui qui organise les différentes parties de la page.
*/
function App() {
  // return définit ce que notre composant affiche à l'écran.
  return (
    // Conteneur principal de toute notre page.
    // min-h-screen : hauteur minimale égale à celle de l'écran.
    // bg-[#F5F8F5] : couleur de fond personnalisée.
    // text-gray-800 : couleur du texte par défaut.
    <div className="min-h-screen bg-[#F5F8F5] text-gray-800">
      {/* AFFICHAGE DE LA BARRE DE NAVIGATION */}
      {/* Navbar est le composant que nous avons importé. */}
      <Navbar />

      {/* SECTION PRINCIPALE DE LA PAGE */}
      <main className="max-w-7xl mx-auto px-6 py-20">
        {/* Organisation en deux colonnes sur écran moyen ou grand. */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* COLONNE GAUCHE : présentation de NEXORA */}
          <section>
            {/* Petit texte introductif */}
            <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Votre avenir commence aujourd'hui
            </span>

            {/* Titre principal de la page */}
            <h1 className="text-4xl md:text-6xl font-bold text-green-950 leading-tight mb-6">
              Préparez votre avenir.
              <span className="text-green-700">
                {" "}
                Entreprenez avec confiance.
              </span>
            </h1>

            {/* Description de la plateforme */}
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              NEXORA accompagne les fonctionnaires actifs et retraités dans la
              préparation de leur retraite, la création d'entreprises et le
              développement de leurs projets.
            </p>

            {/* Boutons d'action */}
            <div className="flex flex-wrap gap-4">
              <button className="bg-green-800 hover:bg-green-900 text-white px-7 py-4 rounded-xl font-semibold">
                Découvrir NEXORA
              </button>

              <button className="border border-green-800 text-green-900 hover:bg-green-50 px-7 py-4 rounded-xl font-semibold">
                En savoir plus
              </button>
            </div>
          </section>

          {/* COLONNE DROITE : présentation des avantages */}
          <section className="bg-green-900 rounded-3xl p-10 text-white min-h-[350px] flex flex-col justify-center">
            <div className="text-5xl mb-6">🌱</div>

            <h2 className="text-3xl font-bold mb-4">
              Votre expérience est un capital.
            </h2>

            <p className="text-green-100 leading-relaxed">
              Transformez vos compétences, vos idées et votre expérience en
              opportunités entrepreneuriales durables.
            </p>

            {/* Deux avantages de la plateforme */}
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

      {/* PIED DE PAGE */}
      <footer className="border-t border-gray-200 py-6 text-center text-gray-500 text-sm">
        © 2026 NEXORA — Entreprendre. Préparer. Développer.
      </footer>
    </div>
  );
}

// Rend le composant App disponible pour main.jsx.
export default App;
