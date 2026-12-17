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
  X,
  RotateCcw,
  Wallet,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

// Normalise le texte pour faciliter la recherche.
// Par exemple, "numerique" pourra trouver "Numérique".
const normalizeText = (text) =>
  String(text ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

function OpportunitiesPage() {
  // Catégorie sélectionnée dans les filtres.
  const [category, setCategory] = useState("Tous");

  // Texte saisi dans la recherche.
  const [search, setSearch] = useState("");

  // Opportunité actuellement sélectionnée pour afficher sa fiche.
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);

  // Liste de démonstration des opportunités NEXORA.
  // Ces exemples ne sont pas des offres vérifiées ou financées.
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
      details:
        "Cette activité consiste à produire des légumes pour répondre aux besoins des marchés locaux. Le projet peut être développé progressivement selon la superficie disponible, les ressources en eau, les équipements et les débouchés commerciaux.",
      considerations: [
        "Identifier les cultures adaptées à la zone.",
        "Évaluer l'accès à l'eau et aux terres.",
        "Étudier les marchés et les besoins des acheteurs.",
      ],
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
      details:
        "Un projet avicole peut être orienté vers la production d'œufs ou de poulets de chair. Sa faisabilité dépend notamment du coût des aliments, des installations, du suivi sanitaire et des débouchés.",
      considerations: [
        "Choisir le type d'élevage.",
        "Prévoir les installations et les équipements.",
        "Étudier les coûts d'alimentation et de suivi sanitaire.",
      ],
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
      details:
        "Cette idée consiste à organiser l'achat et la distribution de produits locaux auprès des consommateurs, des commerçants ou des entreprises.",
      considerations: [
        "Identifier les produits à commercialiser.",
        "Trouver des fournisseurs fiables.",
        "Étudier les circuits de distribution et les marges.",
      ],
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
      details:
        "La transformation agroalimentaire permet de valoriser les matières premières locales en produits transformés. Le choix de l'activité dépend des ressources disponibles et des besoins du marché.",
      considerations: [
        "Choisir une matière première disponible.",
        "Identifier les équipements nécessaires.",
        "Étudier les normes de qualité et de conservation.",
      ],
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
      details:
        "Les services numériques peuvent inclure la création de sites web, la formation, l'assistance informatique ou la gestion de contenus numériques.",
      considerations: [
        "Identifier les compétences à valoriser.",
        "Définir les services à proposer.",
        "Rechercher les clients potentiels.",
      ],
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
      details:
        "Cette activité consiste à fabriquer et commercialiser des produits artisanaux en s'appuyant sur des compétences techniques, des ressources locales et une clientèle ciblée.",
      considerations: [
        "Choisir les produits à fabriquer.",
        "Évaluer les matières premières et les équipements.",
        "Définir une stratégie de commercialisation.",
      ],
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
      details:
        "Cette activité permet de valoriser son expérience professionnelle à travers des prestations de conseil, de formation ou d'accompagnement auprès de particuliers et d'organisations.",
      considerations: [
        "Identifier les domaines d'expertise.",
        "Définir les prestations proposées.",
        "Identifier les organisations ou personnes à accompagner.",
      ],
    },
  ];

  // Catégories disponibles.
  const categories = [
    "Tous",
    "Agriculture",
    "Commerce",
    "Industrie",
    "Numérique",
    "Artisanat",
    "Services",
  ];

  // Recherche et filtrage simultanés.
  const filteredOpportunities = opportunities.filter((item) => {
    const matchesCategory = category === "Tous" || item.category === category;

    const searchableText = normalizeText(
      `${item.title} ${item.category} ${item.location} ${item.description} ${item.investment}`,
    );

    const matchesSearch = searchableText.includes(normalizeText(search));

    return matchesCategory && matchesSearch;
  });

  // Réinitialise les filtres.
  const resetFilters = () => {
    setCategory("Tous");
    setSearch("");
  };

  return (
    <div className="min-h-screen bg-[#f5f8f5] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* RETOUR AU TABLEAU DE BORD */}
        <Link
          to="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-[#174b35]"
        >
          <ArrowLeft size={18} />
          Retour au tableau de bord
        </Link>

        {/* PRÉSENTATION PRINCIPALE */}
        <section className="relative mb-10 overflow-hidden rounded-3xl bg-gradient-to-r from-[#123d2b] to-[#236747] p-7 text-white sm:p-10">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/5" />

          <div className="relative">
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
          </div>
        </section>

        {/* RECHERCHE */}
        <section className="mb-8">
          <label
            htmlFor="opportunity-search"
            className="mb-3 block text-lg font-semibold text-gray-900"
          >
            Que recherchez-vous ?
          </label>

          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />

            <input
              id="opportunity-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Ex. agriculture, commerce, numérique..."
              className="w-full rounded-2xl border border-gray-200 bg-white py-4 pl-12 pr-4 text-sm outline-none transition focus:border-[#236747] focus:ring-2 focus:ring-[#236747]/10"
            />
          </div>
        </section>

        {/* FILTRES PAR CATÉGORIE */}
        <section className="mb-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-gray-700">
              Explorer par secteur
            </h2>

            {(search || category !== "Tous") && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#236747] hover:underline"
              >
                <RotateCcw size={14} />
                Réinitialiser les filtres
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  category === item
                    ? "bg-[#174b35] text-white shadow-sm"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-[#236747] hover:text-[#174b35]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* RÉSULTATS */}
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Opportunités à explorer
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Découvrez des idées pour construire votre projet.
              </p>
            </div>

            <span className="rounded-full bg-[#e9f2ec] px-3 py-1.5 text-sm font-semibold text-[#174b35]">
              {filteredOpportunities.length} résultat
              {filteredOpportunities.length !== 1 ? "s" : ""}
            </span>
          </div>

          {/* CARTES DES OPPORTUNITÉS */}
          {filteredOpportunities.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredOpportunities.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.id}
                    className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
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

                    <div className="mb-5 space-y-3 border-t border-gray-100 pt-4">
                      <p className="flex items-center gap-2 text-xs text-gray-500">
                        <MapPin size={15} />
                        {item.location}
                      </p>

                      <p className="flex items-start gap-2 text-xs text-gray-500">
                        <Wallet size={15} className="shrink-0" />
                        <span>Investissement : {item.investment}</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedOpportunity(item)}
                      className="inline-flex items-center justify-between rounded-xl border border-[#236747] px-4 py-3 text-sm font-semibold text-[#236747] transition hover:bg-[#174b35] hover:text-white"
                    >
                      Découvrir le projet
                      <ArrowRight size={17} />
                    </button>
                  </article>
                );
              })}
            </div>
          ) : (
            /* AUCUN RÉSULTAT */
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
              <Search className="mx-auto mb-3 text-gray-400" size={30} />

              <h3 className="font-semibold text-gray-800">
                Aucune opportunité trouvée
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Essayez un autre mot-clé ou sélectionnez une autre catégorie.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#174b35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#236747]"
              >
                <RotateCcw size={16} />
                Afficher toutes les opportunités
              </button>
            </div>
          )}
        </section>

        {/* AVERTISSEMENT SUR LES DONNÉES */}
        <p className="mt-8 text-center text-xs leading-5 text-gray-400">
          Les opportunités présentées sont des exemples illustratifs. Les
          conditions, coûts et possibilités réels devront être vérifiés avant
          toute décision d'investissement.
        </p>
      </div>

      {/* FENÊTRE DE DÉTAIL D'UNE OPPORTUNITÉ */}
      {selectedOpportunity && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          onClick={() => setSelectedOpportunity(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="opportunity-modal-title"
            className="my-auto w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e9f2ec] text-[#236747]">
                  {(() => {
                    const Icon = selectedOpportunity.icon;
                    return <Icon size={25} />;
                  })()}
                </div>

                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#42815d]">
                    {selectedOpportunity.category}
                  </span>

                  <h2
                    id="opportunity-modal-title"
                    className="mt-1 text-xl font-bold text-[#183b2b]"
                  >
                    {selectedOpportunity.title}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                aria-label="Fermer la fiche"
                onClick={() => setSelectedOpportunity(null)}
                className="rounded-xl p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={21} />
              </button>
            </div>

            <div className="mb-6 rounded-xl bg-[#f5f8f5] p-4">
              <p className="text-sm leading-7 text-gray-600">
                {selectedOpportunity.details}
              </p>
            </div>

            <div className="mb-6 space-y-4">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <MapPin size={18} className="text-[#236747]" />
                Localisation indicative : {selectedOpportunity.location}
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Wallet size={18} className="text-[#236747]" />
                Investissement : {selectedOpportunity.investment}
              </div>
            </div>

            <div className="mb-7">
              <h3 className="mb-4 font-semibold text-[#183b2b]">
                Points à étudier avant de se lancer
              </h3>

              <ul className="space-y-3">
                {selectedOpportunity.considerations.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm leading-6 text-gray-600"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#42815d]"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-orange-50 p-4">
              <p className="text-xs leading-5 text-orange-800">
                Cette fiche présente une idée de projet à étudier. Elle ne
                constitue ni une offre de financement ni une garantie de
                rentabilité.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedOpportunity(null)}
              className="mt-6 w-full rounded-xl bg-[#174b35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#236747]"
            >
              Fermer la fiche
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default OpportunitiesPage;
