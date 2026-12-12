import {
  Sprout,
  ShoppingBag,
  BriefcaseBusiness,
  Factory,
  Laptop,
  ArrowRight,
} from "lucide-react";

const opportunities = [
  {
    // Secteur agricole et agroalimentaire
    title: "Agriculture et agroalimentaire",
    description:
      "Explorez les possibilités de production agricole, d'élevage et de transformation des produits locaux.",
    icon: Sprout,
  },
  {
    // Secteur commercial
    title: "Commerce et distribution",
    description:
      "Découvrez des idées d'activités dans la vente, la distribution et les échanges commerciaux.",
    icon: ShoppingBag,
  },
  {
    // Secteur des services
    title: "Services et prestations",
    description:
      "Développez une activité basée sur vos compétences, votre expérience et votre savoir-faire.",
    icon: BriefcaseBusiness,
  },
  {
    // Secteur industriel
    title: "Transformation et industrie",
    description:
      "Identifiez des opportunités dans la production et la transformation de matières premières.",
    icon: Factory,
  },
  {
    // Secteur numérique
    title: "Numérique et technologies",
    description:
      "Explorez les projets liés au numérique, aux solutions technologiques et à l'innovation.",
    icon: Laptop,
  },
];

function Opportunities() {
  return (
    // Section principale des opportunités
    <section id="opportunites" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* En-tête de la section */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-semibold uppercase tracking-wider text-green-700">
            Nos opportunités
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Découvrez de nouvelles perspectives entrepreneuriales
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            Explorez différents secteurs d'activité et identifiez les
            possibilités qui correspondent à vos ambitions et à votre
            expérience.
          </p>
        </div>

        {/* Grille des secteurs d'activité */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {opportunities.map((item, index) => {
            // Récupération de l'icône correspondant au secteur
            const Icon = item.icon;

            return (
              <article
                key={index}
                className="group rounded-2xl border border-gray-100 bg-[#F8FAF8] p-7 transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl"
              >
                {/* Icône du secteur */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-700">
                  <Icon size={27} />
                </div>

                {/* Titre et description */}
                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mb-6 leading-7 text-gray-600">
                  {item.description}
                </p>

                {/* Lien de découverte : destination à définir plus tard */}
                <button
                  type="button"
                  className="inline-flex items-center gap-2 font-semibold text-green-700 transition group-hover:gap-3"
                >
                  Découvrir
                  <ArrowRight size={18} />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Opportunities;
