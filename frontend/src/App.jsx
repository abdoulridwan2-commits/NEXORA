import { BrowserRouter, Routes, Route } from "react-router-dom";

// Importation de la page d'accueil.
import Home from "./pages/Home";

// Importation des pages d'authentification.
import Login from "./pages/Login";
import Register from "./pages/Register";

// Importation des pages de l'espace utilisateur.
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

// Importation des pages de l'espace expert.
import ExpertDashboard from "./pages/expert/ExpertDashboard";
import ExpertProfile from "./pages/expert/ExpertProfile";
import ExpertAppointments from "./pages/expert/ExpertAppointments";
import ExpertBeneficiaries from "./pages/expert/ExpertBeneficiaries";
import ExpertMessages from "./pages/expert/ExpertMessages";
import ExpertStatistics from "./pages/expert/ExpertStatistics";

// Importation des autres fonctionnalités.
import RetirementPreparation from "./pages/RetirementPreparation";
import OpportunitiesPage from "./pages/OpportunitiesPage";
import MyProjects from "./pages/MyProjects";
import AssistantIA from "./pages/AssistantIA";
import Appointments from "./pages/Appointments";
import Notifications from "./pages/Notifications";

function App() {
  return (
    // BrowserRouter permet de naviguer entre les pages sans recharger le site.
    <BrowserRouter>
      <Routes>
        {/* Page d'accueil */}
        <Route path="/" element={<Home />} />

        {/* Authentification */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Espace utilisateur */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />

        {/* Espace expert */}
        <Route path="/expert/dashboard" element={<ExpertDashboard />} />
        <Route path="/expert/profile" element={<ExpertProfile />} />
        <Route path="/expert/appointments" element={<ExpertAppointments />} />
        <Route path="/expert/beneficiaries" element={<ExpertBeneficiaries />} />
        <Route path="/expert/messages" element={<ExpertMessages />} />
        <Route path="/expert/statistics" element={<ExpertStatistics />} />

        {/* Préparation à la retraite */}
        <Route
          path="/retirement-preparation"
          element={<RetirementPreparation />}
        />

        {/* Opportunités entrepreneuriales */}
        <Route path="/opportunities" element={<OpportunitiesPage />} />

        {/* Gestion des projets */}
        <Route path="/my-projects" element={<MyProjects />} />

        {/* Assistant intelligent */}
        <Route path="/assistant" element={<AssistantIA />} />

        {/* Rendez-vous avec un expert - espace utilisateur */}
        <Route path="/appointments" element={<Appointments />} />

        {/* Centre de notifications */}
        <Route path="/notifications" element={<Notifications />} />
      </Routes>
    </BrowserRouter>
  );
}

// Exportation du composant principal.
export default App;
