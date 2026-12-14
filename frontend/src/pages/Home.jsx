import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Opportunities from "../components/Opportunities";
import HowItWorks from "../components/HowItWorks";
import Approach from "../components/Approach";
import Footer from "../components/Footer"; // Importation du nouveau Footer.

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

      {/* Nouveau pied de page complet */}
      <Footer />
    </>
  );
}

export default Home;
