import { BrowserRouter, Routes, Route } from "react-router-dom";

// Importation de la page Assistant IA.
import AssistantIA from "./pages/AssistantIA";

// Importation de la page d'accueil.
import Home from "./pages/Home";

// Importation des pages d'authentification.
import Login from "./pages/Login";
import Register from "./pages/Register";

// Importation des pages de l'espace utilisateur.
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

// Importation de la page de préparation à la retraite.
import RetirementPreparation from "./pages/RetirementPreparation";

// Importation de la page de découverte des opportunités.
import OpportunitiesPage from "./pages/OpportunitiesPage";

// Importation de la page de gestion des projets.
import MyProjects from "./pages/MyProjects";

// Importation de la page de prise de rendez-vous.
import Appointments from "./pages/Appointments";

function App() {
  return (
    // BrowserRouter active la navigation entre les différentes pages.
    <BrowserRouter>
      <Routes>
        {/* Page d'accueil de NEXORA */}
        <Route path="/" element={<Home />} />

        {/* Page de connexion des utilisateurs */}
        <Route path="/login" element={<Login />} />

        {/* Page de création de compte */}
        <Route path="/register" element={<Register />} />

        {/* Tableau de bord de l'utilisateur */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Page de consultation et modification du profil */}
        <Route path="/profile" element={<Profile />} />

        {/* Page de préparation à la retraite */}
        <Route
          path="/retirement-preparation"
          element={<RetirementPreparation />}
        />

        {/* Page de découverte des opportunités */}
        <Route path="/opportunities" element={<OpportunitiesPage />} />

        {/* Page de gestion des projets */}
        <Route path="/my-projects" element={<MyProjects />} />

        {/* Page de l'assistant intelligent */}
        <Route path="/assistant" element={<AssistantIA />} />

        {/* Page de prise de rendez-vous avec un expert */}
        <Route path="/appointments" element={<Appointments />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
