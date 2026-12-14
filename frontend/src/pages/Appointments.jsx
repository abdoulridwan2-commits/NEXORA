import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  UserRound,
  BriefcaseBusiness,
  Video,
  MapPin,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

function Appointments() {
  // Stocke les informations saisies dans le formulaire.
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    domain: "",
    meetingType: "En visioconférence",
    date: "",
    time: "",
    message: "",
  });

  // Indique si le formulaire a été soumis.
  const [submitted, setSubmitted] = useState(false);

  // Met à jour le champ correspondant à chaque saisie.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Vérifie les champs obligatoires et affiche une confirmation locale.
  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F8F5] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        {/* En-tête de la page */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-green-700">
            ACCOMPAGNEMENT NEXORA
          </p>

          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Prendre rendez-vous
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
            Échangez avec un expert pour obtenir des conseils adaptés à vos
            projets professionnels et entrepreneuriaux.
          </p>
        </div>

        {/* Présentation des avantages */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <UserRound className="mb-3 text-green-700" size={25} />
            <h3 className="font-semibold text-gray-900">Experts qualifiés</h3>
            <p className="mt-1 text-sm text-gray-500">
              Un accompagnement adapté à vos besoins.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <CalendarDays className="mb-3 text-green-700" size={25} />
            <h3 className="font-semibold text-gray-900">
              Rendez-vous organisé
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Choisissez une date qui vous convient.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <Video className="mb-3 text-green-700" size={25} />
            <h3 className="font-semibold text-gray-900">
              À distance ou en présentiel
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Choisissez votre mode de rencontre.
            </p>
          </div>
        </div>

        {/* Formulaire de réservation */}
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8">
            <h2 className="mb-2 text-xl font-bold text-gray-900">
              Informations du rendez-vous
            </h2>

            <p className="mb-7 text-sm text-gray-500">
              Remplissez les informations ci-dessous pour exprimer votre
              demande.
            </p>

            {submitted ? (
              <div className="rounded-xl border border-green-100 bg-green-50 p-6">
                <CheckCircle2 className="mb-3 text-green-700" size={35} />

                <h3 className="text-lg font-bold text-green-900">
                  Demande enregistrée !
                </h3>

                <p className="mt-2 text-sm leading-6 text-green-800">
                  Votre demande de rendez-vous a été enregistrée dans cette
                  démonstration. La réservation n'est pas encore transmise à un
                  expert.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-5 text-sm font-semibold text-green-800 hover:underline"
                >
                  Faire une nouvelle demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Nom et adresse e-mail */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Votre nom complet"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Adresse e-mail
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="exemple@email.com"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    />
                  </div>
                </div>

                {/* Domaine d'expertise */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Domaine d'accompagnement
                  </label>

                  <select
                    name="domain"
                    value={formData.domain}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  >
                    <option value="">Sélectionnez un domaine</option>
                    <option value="Entrepreneuriat">Entrepreneuriat</option>
                    <option value="Agriculture">Agriculture</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Finance et investissement">
                      Finance et investissement
                    </option>
                    <option value="Préparation à la retraite">
                      Préparation à la retraite
                    </option>
                    <option value="Numérique">Numérique et innovation</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>

                {/* Type de rendez-vous */}
                <div>
                  <label className="mb-3 block text-sm font-medium text-gray-700">
                    Mode de rencontre
                  </label>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4 has-[:checked]:border-green-600 has-[:checked]:bg-green-50">
                      <input
                        type="radio"
                        name="meetingType"
                        value="En visioconférence"
                        checked={formData.meetingType === "En visioconférence"}
                        onChange={handleChange}
                        className="accent-green-700"
                      />
                      <Video size={19} className="text-green-700" />
                      <span className="text-sm font-medium text-gray-700">
                        Visioconférence
                      </span>
                    </label>

                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4 has-[:checked]:border-green-600 has-[:checked]:bg-green-50">
                      <input
                        type="radio"
                        name="meetingType"
                        value="En présentiel"
                        checked={formData.meetingType === "En présentiel"}
                        onChange={handleChange}
                        className="accent-green-700"
                      />
                      <MapPin size={19} className="text-green-700" />
                      <span className="text-sm font-medium text-gray-700">
                        En présentiel
                      </span>
                    </label>
                  </div>
                </div>

                {/* Date et heure */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Date souhaitée
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split("T")[0]}
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Heure souhaitée
                    </label>
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    />
                  </div>
                </div>

                {/* Message complémentaire */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Décrivez votre besoin
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Expliquez brièvement votre projet ou vos préoccupations..."
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                {/* Bouton d'envoi */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-800 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-green-900"
                >
                  Envoyer ma demande
                  <ArrowRight size={18} />
                </button>
              </form>
            )}
          </div>

          {/* Informations complémentaires */}
          <aside className="h-fit rounded-2xl bg-green-950 p-6 text-white">
            <CalendarDays size={30} className="mb-5 text-green-300" />

            <h2 className="text-xl font-bold">
              Votre projet mérite un accompagnement adapté.
            </h2>

            <p className="mt-3 text-sm leading-6 text-green-100">
              NEXORA ambitionne de mettre en relation les utilisateurs avec des
              professionnels capables de les guider dans leurs décisions et
              leurs projets.
            </p>

            <div className="my-6 h-px bg-green-800" />

            <div className="flex items-start gap-3">
              <Clock3 size={19} className="mt-1 shrink-0 text-green-300" />
              <p className="text-sm text-green-100">
                La durée et la disponibilité des rendez-vous seront précisées
                lors de la mise en place du service.
              </p>
            </div>

            <div className="mt-5 flex items-start gap-3">
              <BriefcaseBusiness
                size={19}
                className="mt-1 shrink-0 text-green-300"
              />
              <p className="text-sm text-green-100">
                Plusieurs domaines d'expertise pourront être proposés.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Appointments;
