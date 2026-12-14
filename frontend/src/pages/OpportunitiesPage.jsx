import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Sprout,
  ShoppingBag,
  Factory,
  Laptop,
  BriefcaseBusiness,
  Hammer,
  MapPin,
  Lightbulb,
} from "lucide-react";
import { Link } from "react-router-dom";

function OpportunitiesPage() {
  // Stocke la catégorie actuellement sélectionnée.
  const [category, setCategory] = useState("Tous");

  // Stocke le texte saisi dans la barre de recherche.
  const [search, setSearch] = useState("");

  // Liste de démonstration des opportunités disponibles sur NEXORA.
  // Ces exemples ne sont pas encore des offres vérifiées ou financées.
  const opportunities = [
    {
      id: 1,
      title: "Production maraîchère",
      category: "Agriculture",
      location: "Togo",
      description:
        "Développer une activité de production de légumes destinés aux marchés locaux.",
      investment: "À évaluer selon le projet",
      icon: Sprout,
    },
    {
      id: 2,
      title: "Élevage de volailles",
      category: "Agriculture",
      location: "Togo",
      description:
        "Créer une petite exploitation avicole pour la production d'œufs ou de poulets.",
      investment: "À évaluer selon le projet",
      icon: Sprout,
    },
    {
      id: 3,
      title: "Commerce de produits locaux",
      category: "Commerce",
      location: "Togo",
      description:
        "Mettre en place une activité de distribution de produits agricoles et locaux.",
      investment: "À évaluer selon le projet",
      icon: ShoppingBag,
    },
    {
      id: 4,
      title: "Transformation agroalimentaire",
      category: "Industrie",
      location: "Togo",
      description:
        "Transformer des matières premières locales en produits à valeur ajoutée.",
      investment: "À évaluer selon le projet",
      icon: Factory,
    },
    {
      id: 5,
      title: "Services numériques",
      category: "Numérique",
      location: "Togo",
      description:
        "Proposer des services de création de sites web, de formation ou d'assistance numérique.",
      investment: "À évaluer selon le projet",
      icon: Laptop,
    },
    {
      id: 6,
      title: "Artisanat et fabrication",
      category: "Artisanat",
      location: "Togo",
      description:
        "Créer une activité de fabrication et de commercialisation de produits artisanaux.",
      investment: "À évaluer selon le projet",
      icon: Hammer,
    },
    {
      id: 7,
      title: "Conseil et accompagnement",
      category: "Services",
      location: "Togo",
      description:
        "Valoriser son expérience professionnelle en proposant des prestations de conseil.",
      investment: "À évaluer selon le projet",
      icon: BriefcaseBusiness,
    },
  ];

  // Catégories utilisées pour filtrer les opportunités.
  const categories = [
    "Tous",
    "Agriculture",
    "Commerce",
    "Industrie",
    "Numérique",
    "Artisanat",
    "Services",
  ];

  // Filtre les opportunités selon la catégorie et le texte recherché.
  const filteredOpportunities = opportunities.filter((item) => {
    const matchesCategory = category === "Tous" || item.category === category;

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f5f8f5] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Lien de retour vers le tableau de bord */}
        <Link
          to="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#174b35]"
        >
          <ArrowLeft size={18} />
          Retour au tableau de bord
        </Link>

        {/* Présentation de l'espace Opportunités */}
        <section className="mb-10 rounded-3xl bg-gradient-to-r from-[#123d2b] to-[#236747] p-7 text-white sm:p-10">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
            <Lightbulb size={25} />
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-green-200">
            Explorez votre potentiel
          </p>

          <h1 className="mb-4 max-w-2xl text-3xl font-bold sm:text-4xl">
            Découvrez de nouvelles opportunités pour entreprendre.
          </h1>

          <p className="max-w-2xl text-sm leading-7 text-green-50 sm:text-base">
            Explorez des idées d'activités, identifiez de nouveaux secteurs et
            imaginez votre prochain projet avec l'accompagnement de NEXORA.
          </p>
        </section>

        {/* Barre de recherche des opportunités */}
        <section className="mb-8">
          <label className="mb-3 block text-lg font-semibold text-gray-900">
            Que recherchez-vous ?
          </label>

          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Ex. agriculture, commerce, numérique..."
              className="w-full rounded-2xl border border-gray-200 bg-white py-4 pl-12 pr-4 text-sm outline-none transition focus:border-[#236747] focus:ring-2 focus:ring-[#236747]/10"
            />
          </div>
        </section>

        {/* Filtres permettant de sélectionner un secteur */}
        <section className="mb-8">
          <h2 className="mb-4 text-sm font-semibold text-gray-700">
            Explorer par secteur
          </h2>

          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  category === item
                    ? "bg-[#174b35] text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-[#236747] hover:text-[#174b35]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* Affichage dynamique des opportunités filtrées */}
        <section>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Opportunités à explorer
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Découvrez des idées pour construire votre projet.
              </p>
            </div>

            <span className="rounded-full bg-[#e9f2ec] px-3 py-1 text-sm font-semibold text-[#174b35]">
              {filteredOpportunities.length} résultats
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredOpportunities.map((item) => {
              // Récupère l'icône propre à chaque opportunité.
              const Icon = item.icon;

              return (
                <article
                  key={item.id}
                  className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e9f2ec] text-[#236747]">
                      <Icon size={24} />
                    </div>

                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mb-3 text-lg font-semibold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mb-5 flex-1 text-sm leading-6 text-gray-500">
                    {item.description}
                  </p>

                  <div className="mb-5 space-y-2 border-t border-gray-100 pt-4">
                    <p className="flex items-center gap-2 text-xs text-gray-500">
                      <MapPin size={15} />
                      {item.location}
                    </p>

                    <p className="text-xs text-gray-500">
                      Investissement : {item.investment}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      alert("La fiche détaillée sera développée prochainement.")
                    }
                    className="inline-flex items-center justify-between rounded-xl border border-[#236747] px-4 py-3 text-sm font-semibold text-[#236747] transition hover:bg-[#174b35] hover:text-white"
                  >
                    Découvrir le projet
                    <ArrowRight size={17} />
                  </button>
                </article>
              );
            })}
          </div>

          {/* Message affiché lorsqu'aucune opportunité ne correspond aux filtres */}
          {filteredOpportunities.length === 0 && (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
              <Search className="mx-auto mb-3 text-gray-400" size={30} />

              <h3 className="font-semibold text-gray-800">
                Aucune opportunité trouvée
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Essayez un autre mot-clé ou sélectionnez une autre catégorie.
              </p>
            </div>
          )}
        </section>

        {/* Mention précisant le caractère illustratif des données */}
        <p className="mt-8 text-center text-xs leading-5 text-gray-400">
          Les opportunités présentées sont des exemples illustratifs. Les
          conditions, coûts et possibilités réels devront être vérifiés avant
          toute décision d'investissement.
        </p>
      </div>
    </div>
  );
}

export default OpportunitiesPage;
