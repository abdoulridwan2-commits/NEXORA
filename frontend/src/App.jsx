import { BrowserRouter, Routes, Route } from "react-router-dom";

// Importation des pages principales de NEXORA.
// Importation de la page des opportunités.
import OpportunitiesPage from "./pages/OpportunitiesPage";
// Importation de la page de préparation à la retraite.
import RetirementPreparation from "./pages/RetirementPreparation";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

function App() {
  return (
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
      </Routes>
    </BrowserRouter>
  );
}

export default App;
