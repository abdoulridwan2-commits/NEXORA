import { useState } from "react";
import {
  ArrowLeft,
  Plus,
  FolderKanban,
  Sprout,
  BriefcaseBusiness,
  Laptop,
  Clock,
  CheckCircle2,
  CircleDashed,
  ArrowRight,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

function MyProjects() {
  // Contrôle l'ouverture et la fermeture du formulaire de création.
  const [showForm, setShowForm] = useState(false);

  // Stocke les informations du nouveau projet.
  const [formData, setFormData] = useState({
    title: "",
    sector: "",
    description: "",
  });

  // Contient les projets de démonstration affichés dans la page.
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Projet de production maraîchère",
      sector: "Agriculture",
      description:
        "Développer une activité de production et de commercialisation de légumes.",
      status: "En préparation",
      progress: 35,
      icon: Sprout,
    },
    {
      id: 2,
      title: "Commerce de produits locaux",
      sector: "Commerce",
      description:
        "Créer une activité de distribution de produits agricoles locaux.",
      status: "En cours",
      progress: 60,
      icon: BriefcaseBusiness,
    },
    {
      id: 3,
      title: "Services numériques",
      sector: "Numérique",
      description:
        "Proposer des prestations de création de sites web et d'assistance numérique.",
      status: "Terminé",
      progress: 100,
      icon: Laptop,
    },
  ]);

  // Met à jour les champs du formulaire à chaque saisie.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Ajoute un nouveau projet à la liste affichée.
  const handleSubmit = (event) => {
    event.preventDefault();

    const newProject = {
      id: Date.now(),
      title: formData.title,
      sector: formData.sector,
      description: formData.description,
      status: "En préparation",
      progress: 0,
      icon: FolderKanban,
    };

    setProjects((previousProjects) => [newProject, ...previousProjects]);

    // Réinitialise le formulaire après la création du projet.
    setFormData({
      title: "",
      sector: "",
      description: "",
    });

    setShowForm(false);
  };

  // Détermine l'icône et la couleur du statut du projet.
  const getStatusStyle = (status) => {
    if (status === "Terminé") {
      return {
        icon: CheckCircle2,
        color: "text-green-700 bg-green-50",
      };
    }

    if (status === "En cours") {
      return {
        icon: Clock,
        color: "text-blue-700 bg-blue-50",
      };
    }

    return {
      icon: CircleDashed,
      color: "text-orange-700 bg-orange-50",
    };
  };

  return (
    <div className="min-h-screen bg-[#f5f8f5] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Retour vers le tableau de bord */}
        <Link
          to="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#174b35]"
        >
          <ArrowLeft size={18} />
          Retour au tableau de bord
        </Link>

        {/* Présentation de l'espace Mes projets */}
        <section className="mb-10 rounded-3xl bg-gradient-to-r from-[#123d2b] to-[#236747] p-7 text-white sm:p-10">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
            <FolderKanban size={25} />
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-green-200">
            Votre espace entrepreneurial
          </p>

          <h1 className="mb-4 max-w-2xl text-3xl font-bold sm:text-4xl">
            Donnez vie à vos idées et suivez vos projets.
          </h1>

          <p className="max-w-2xl text-sm leading-7 text-green-50 sm:text-base">
            Retrouvez vos projets, organisez vos idées et avancez
            progressivement vers la réalisation de vos ambitions.
          </p>
        </section>

        {/* Indicateurs résumant les projets de l'utilisateur */}
        <section className="mb-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total des projets</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {projects.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Projets en cours</p>
            <h2 className="mt-2 text-3xl font-bold text-blue-700">
              {
                projects.filter((project) => project.status === "En cours")
                  .length
              }
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Projets terminés</p>
            <h2 className="mt-2 text-3xl font-bold text-green-700">
              {
                projects.filter((project) => project.status === "Terminé")
                  .length
              }
            </h2>
          </div>
        </section>

        {/* En-tête de la liste et bouton de création */}
        <section>
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Mes projets</h2>

              <p className="mt-1 text-sm text-gray-500">
                Gérez et suivez vos différentes initiatives.
              </p>
            </div>

            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174b35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#236747]"
            >
              <Plus size={19} />
              Nouveau projet
            </button>
          </div>

          {/* Formulaire affiché uniquement lorsque l'utilisateur le demande */}
          {showForm && (
            <div className="mb-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">
                  Créer un projet
                </h3>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                  aria-label="Fermer le formulaire"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Nom du projet
                  </label>

                  <input
                    required
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Ex. Projet agricole..."
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#236747]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Secteur d'activité
                  </label>

                  <select
                    required
                    name="sector"
                    value={formData.sector}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#236747]"
                  >
                    <option value="">Choisir un secteur</option>
                    <option value="Agriculture">Agriculture et élevage</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Industrie">
                      Industrie et transformation
                    </option>
                    <option value="Numérique">Numérique et technologies</option>
                    <option value="Services">Services</option>
                    <option value="Artisanat">Artisanat</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Description du projet
                  </label>

                  <textarea
                    required
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Présentez brièvement votre idée..."
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#236747]"
                  />
                </div>

                <button
                  type="submit"
                  className="rounded-xl bg-[#174b35] px-6 py-3 text-sm font-semibold text-white hover:bg-[#236747]"
                >
                  Enregistrer le projet
                </button>
              </form>
            </div>
          )}

          {/* Affichage des projets enregistrés dans l'état React */}
          <div className="grid gap-5 lg:grid-cols-2">
            {projects.map((project) => {
              // Récupère l'icône et le style du statut du projet.
              const Icon = project.icon;
              const statusStyle = getStatusStyle(project.status);
              const StatusIcon = statusStyle.icon;

              return (
                <article
                  key={project.id}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                >
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e9f2ec] text-[#236747]">
                      <Icon size={23} />
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium ${statusStyle.color}`}
                    >
                      <StatusIcon size={14} />
                      {project.status}
                    </span>
                  </div>

                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#2d8056]">
                    {project.sector}
                  </p>

                  <h3 className="mb-3 text-lg font-bold text-gray-900">
                    {project.title}
                  </h3>

                  <p className="mb-6 text-sm leading-6 text-gray-500">
                    {project.description}
                  </p>

                  {/* Barre de progression du projet */}
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="font-medium text-gray-600">
                      Progression
                    </span>

                    <span className="font-bold text-[#174b35]">
                      {project.progress}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-[#2d8056] transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      alert(
                        "Le suivi détaillé de ce projet sera développé prochainement.",
                      )
                    }
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#236747] hover:underline"
                  >
                    Voir le projet
                    <ArrowRight size={16} />
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* Information sur le fonctionnement actuel de cette démonstration */}
        <p className="mt-8 text-center text-xs leading-5 text-gray-400">
          Les projets sont actuellement conservés dans la mémoire de la page.
          Ils seront reliés à un compte utilisateur et à la base de données lors
          du développement du backend.
        </p>
      </div>
    </div>
  );
}

export default MyProjects;
