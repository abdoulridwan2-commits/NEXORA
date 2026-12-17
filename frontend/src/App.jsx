import { BrowserRouter, Routes, Route } from "react-router-dom";

// ==========================================
// PAGE D'ACCUEIL
// ==========================================
import Home from "./pages/Home";

// ==========================================
// PAGES D'AUTHENTIFICATION
// ==========================================
import Login from "./pages/Login";
import Register from "./pages/Register";

// ==========================================
// ESPACE UTILISATEUR
// ==========================================
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Diagnostic from "./pages/Diagnostic";
import SettingsPage from "./pages/Settings";

// ==========================================
// ESPACE EXPERT
// ==========================================
import ExpertDashboard from "./pages/expert/ExpertDashboard";
import ExpertProfile from "./pages/expert/ExpertProfile";
import ExpertAppointments from "./pages/expert/ExpertAppointments";
import ExpertBeneficiaries from "./pages/expert/ExpertBeneficiaries";
import ExpertMessages from "./pages/expert/ExpertMessages";
import ExpertStatistics from "./pages/expert/ExpertStatistics";

// ==========================================
// ESPACE ADMINISTRATEUR
// ==========================================
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminExperts from "./pages/admin/AdminExperts";
import AdminProjects from "./pages/admin/AdminProjects";
import AdminActivity from "./pages/admin/AdminActivity";
import AdminSettings from "./pages/admin/AdminSettings";

// ==========================================
// AUTRES FONCTIONNALITÉS
// ==========================================
import RetirementPreparation from "./pages/RetirementPreparation";
import OpportunitiesPage from "./pages/OpportunitiesPage";
import MyProjects from "./pages/MyProjects";
import AssistantIA from "./pages/AssistantIA";
import Appointments from "./pages/Appointments";
import Notifications from "./pages/Notifications";

// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PAGE D'ACCUEIL */}
        <Route path="/" element={<Home />} />

        {/* AUTHENTIFICATION */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ESPACE UTILISATEUR */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/diagnostic" element={<Diagnostic />} />

        {/* PARAMÈTRES UTILISATEUR */}
        <Route path="/settings" element={<SettingsPage />} />

        {/* ESPACE EXPERT */}
        <Route path="/expert/dashboard" element={<ExpertDashboard />} />
        <Route path="/expert/profile" element={<ExpertProfile />} />
        <Route path="/expert/appointments" element={<ExpertAppointments />} />
        <Route path="/expert/beneficiaries" element={<ExpertBeneficiaries />} />
        <Route path="/expert/messages" element={<ExpertMessages />} />
        <Route path="/expert/statistics" element={<ExpertStatistics />} />

        {/* ESPACE ADMINISTRATEUR */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/experts" element={<AdminExperts />} />
        <Route path="/admin/projects" element={<AdminProjects />} />
        <Route path="/admin/activity" element={<AdminActivity />} />
        <Route path="/admin/settings" element={<AdminSettings />} />

        {/* PRÉPARATION À LA RETRAITE */}
        <Route
          path="/retirement-preparation"
          element={<RetirementPreparation />}
        />

        {/* OPPORTUNITÉS ENTREPRENEURIALES */}
        <Route path="/opportunities" element={<OpportunitiesPage />} />

        {/* PROJETS DE L'UTILISATEUR */}
        <Route path="/my-projects" element={<MyProjects />} />

        {/* ASSISTANT INTELLIGENT */}
        <Route path="/assistant" element={<AssistantIA />} />

        {/* RENDEZ-VOUS UTILISATEUR */}
        <Route path="/appointments" element={<Appointments />} />

        {/* CENTRE DE NOTIFICATIONS */}
        <Route path="/notifications" element={<Notifications />} />
      </Routes>
    </BrowserRouter>
  );
}

// ==========================================
// EXPORTATION DU COMPOSANT PRINCIPAL
// ==========================================
export default App;
