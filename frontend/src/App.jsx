import { BrowserRouter, Routes, Route } from "react-router-dom";

// Importation des pages de NEXORA.
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    // BrowserRouter permet de naviguer entre les pages sans recharger le site.
    <BrowserRouter>
      <Routes>
        {/* Page d'accueil */}
        <Route path="/" element={<Home />} />

        {/* Page de connexion */}
        <Route path="/login" element={<Login />} />

        {/* Page d'inscription */}
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

// Exportation du composant principal.
export default App;
