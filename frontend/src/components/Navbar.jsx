/*
  On importe Navbar depuis le dossier components.
  Ce composant affiche la barre de navigation.
*/
import Navbar from "./components/Navbar";

/*
  On importe Hero depuis le même dossier.
  Ce composant affiche la section principale.
*/
import Hero from "./components/Hero";

// Composant principal de l'application.
function App() {
  // return organise les composants de notre page.
  return (
    // Conteneur général de l'application.
    <div className="min-h-screen bg-[#F5F8F5] text-gray-800">
      {/* Affiche la barre de navigation. */}
      <Navbar />

      {/* Affiche la section principale. */}
      <Hero />

      {/* Pied de page de NEXORA. */}
      <footer className="border-t border-gray-200 py-6 text-center text-gray-500 text-sm">
        © 2026 NEXORA — Entreprendre. Préparer. Développer.
      </footer>
    </div>
  );
}

// Rend App disponible pour main.jsx.
export default App;
