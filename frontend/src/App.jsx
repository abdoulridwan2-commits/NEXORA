/*
  IMPORTATION DES COMPOSANTS

  Chaque composant représente une partie de notre page NEXORA.
*/
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Opportunities from "./components/Opportunities";
import Approach from "./components/Approach";

/*
  App est le composant principal.
  Il assemble toutes les sections de notre page d'accueil.
*/
function App() {
  return (
    // Conteneur principal de toute notre application.
    <div className="min-h-screen bg-[#F5F8F5] text-gray-800">
      {/* Affiche la barre de navigation. */}
      <Navbar />

      {/* Affiche la section de présentation principale. */}
      <Hero />

      {/* Affiche les services proposés par NEXORA. */}
      <Services />

      {/* Affiche les secteurs d'opportunités entrepreneuriales. */}
      <Opportunities />

      {/* Présente l'approche de NEXORA : IA et expertise humaine. */}
      <Approach />

      {/* Pied de page de notre plateforme. */}
      <footer className="border-t border-gray-200 py-6 text-center text-gray-500 text-sm">
        © 2026 NEXORA — Entreprendre. Préparer. Développer.
      </footer>
    </div>
  );
}

// Rend App disponible pour main.jsx.
export default App;
