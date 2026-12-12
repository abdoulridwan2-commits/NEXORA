import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Opportunities from "./components/Opportunities";
import HowItWorks from "./components/HowItWorks";
import Approach from "./components/Approach";

function App() {
  return (
    <>
      {/* Barre de navigation principale */}
      <Navbar />

      {/* Section d'accueil : présentation de NEXORA */}
      <Hero />

      {/* Présentation des services de la plateforme */}
      <Services />

      {/* Présentation des opportunités entrepreneuriales */}
      <Opportunities />

      {/* Présentation des quatre étapes du fonctionnement de NEXORA */}
      <HowItWorks />

      {/* Présentation de l'accompagnement par l'IA et les experts humains */}
      <Approach />

      {/* Pied de page de la plateforme */}
      <footer className="bg-green-950 px-6 py-8 text-center text-white">
        <p className="text-sm">
          © {new Date().getFullYear()} NEXORA. Tous droits réservés.
        </p>

        <p className="mt-2 text-sm text-green-200">
          Votre avenir commence aujourd'hui.
        </p>
      </footer>
    </>
  );
}

// Exportation du composant principal de l'application.
export default App;
