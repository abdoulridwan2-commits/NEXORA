import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Opportunities from "../components/Opportunities";
import HowItWorks from "../components/HowItWorks";
import Approach from "../components/Approach";

function Home() {
  return (
    <>
      {/* Barre de navigation principale */}
      <Navbar />

      {/* Présentation de NEXORA */}
      <Hero />

      {/* Services proposés */}
      <Services />

      {/* Opportunités entrepreneuriales */}
      <Opportunities />

      {/* Étapes du fonctionnement */}
      <HowItWorks />

      {/* Accompagnement par l'IA et les experts */}
      <Approach />

      {/* Pied de page */}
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

export default Home;
