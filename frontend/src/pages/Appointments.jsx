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
  ClipboardList,
} from "lucide-react";

const STORAGE_KEY = "nexora_appointments";

function getSavedAppointments() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function Appointments() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    domain: "",
    meetingType: "En visioconférence",
    date: "",
    time: "",
    message: "",
  });

  const [submittedAppointment, setSubmittedAppointment] = useState(null);
  const [appointments, setAppointments] = useState(getSavedAppointments);
  const [error, setError] = useState("");

  const today = new Date();
  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  // Met à jour les champs du formulaire.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setError("");
  };

  // Enregistre la demande dans le navigateur.
  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (formData.date < localToday) {
      setError("Veuillez sélectionner une date valide.");
      return;
    }

    const newAppointment = {
      id: `NEX-${Date.now()}`,
      ...formData,
      status: "En attente",
      createdAt: new Date().toISOString(),
    };

    try {
      const updatedAppointments = [...appointments, newAppointment];

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAppointments));

      setAppointments(updatedAppointments);
      setSubmittedAppointment(newAppointment);

      setFormData({
        name: "",
        email: "",
        domain: "",
        meetingType: "En visioconférence",
        date: "",
        time: "",
        message: "",
      });
    } catch {
      setError(
        "Impossible d'enregistrer votre demande. Vérifiez l'espace disponible dans votre navigateur.",
      );
    }
  };

  // Prépare une nouvelle demande.
  const handleNewAppointment = () => {
    setSubmittedAppointment(null);
    setError("");
  };

  // Formate la date pour l'affichage.
  const formatDate = (date) => {
    return new Date(`${date}T12:00:00`).toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F8F5] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        {/* En-tête */}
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

        {/* Avantages */}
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

        {/* Formulaire et informations */}
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8">
            {submittedAppointment ? (
              /* Confirmation */
              <div className="rounded-xl border border-green-100 bg-green-50 p-6">
                <CheckCircle2 className="mb-3 text-green-700" size={38} />

                <h2 className="text-xl font-bold text-green-900">
                  Demande enregistrée !
                </h2>

                <p className="mt-2 text-sm leading-6 text-green-800">
                  Votre demande a bien été sauvegardée sur cet appareil. Elle
                  est actuellement en attente de confirmation par un expert.
                </p>

                <div className="mt-6 space-y-3 rounded-xl bg-white p-4 text-sm">
                  <p>
                    <span className="font-semibold text-gray-700">
                      Référence :
                    </span>{" "}
                    <span className="font-bold text-green-800">
                      {submittedAppointment.id}
                    </span>
                  </p>

                  <p>
                    <span className="font-semibold text-gray-700">Nom :</span>{" "}
                    {submittedAppointment.name}
                  </p>

                  <p>
                    <span className="font-semibold text-gray-700">
                      Domaine :
                    </span>{" "}
                    {submittedAppointment.domain}
                  </p>

                  <p>
                    <span className="font-semibold text-gray-700">Date :</span>{" "}
                    {formatDate(submittedAppointment.date)}
                  </p>

                  <p>
                    <span className="font-semibold text-gray-700">Heure :</span>{" "}
                    {submittedAppointment.time}
                  </p>

                  <p>
                    <span className="font-semibold text-gray-700">Mode :</span>{" "}
                    {submittedAppointment.meetingType}
                  </p>

                  <p>
                    <span className="font-semibold text-gray-700">
                      Statut :
                    </span>{" "}
                    <span className="font-medium text-amber-600">
                      En attente
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleNewAppointment}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-green-800 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-green-900"
                >
                  Nouvelle demande
                  <ArrowRight size={18} />
                </button>
              </div>
            ) : (
              <>
                <h2 className="mb-2 text-xl font-bold text-gray-900">
                  Informations du rendez-vous
                </h2>

                <p className="mb-7 text-sm text-gray-500">
                  Remplissez les informations ci-dessous pour exprimer votre
                  demande.
                </p>

                {error && (
                  <div
                    role="alert"
                    className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                  >
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Nom et e-mail */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="appointment-name"
                        className="mb-2 block text-sm font-medium text-gray-700"
                      >
                        Nom complet
                      </label>

                      <input
                        id="appointment-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                        placeholder="Votre nom complet"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="appointment-email"
                        className="mb-2 block text-sm font-medium text-gray-700"
                      >
                        Adresse e-mail
                      </label>

                      <input
                        id="appointment-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                        placeholder="exemple@email.com"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                      />
                    </div>
                  </div>

                  {/* Domaine */}
                  <div>
                    <label
                      htmlFor="appointment-domain"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Domaine d'accompagnement
                    </label>

                    <select
                      id="appointment-domain"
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

                  {/* Mode de rencontre */}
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
                          checked={
                            formData.meetingType === "En visioconférence"
                          }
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
                      <label
                        htmlFor="appointment-date"
                        className="mb-2 block text-sm font-medium text-gray-700"
                      >
                        Date souhaitée
                      </label>

                      <input
                        id="appointment-date"
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        min={localToday}
                        required
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="appointment-time"
                        className="mb-2 block text-sm font-medium text-gray-700"
                      >
                        Heure souhaitée
                      </label>

                      <input
                        id="appointment-time"
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="appointment-message"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Décrivez votre besoin
                    </label>

                    <textarea
                      id="appointment-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="4"
                      placeholder="Expliquez brièvement votre projet ou vos préoccupations..."
                      className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    />
                  </div>

                  {/* Envoi */}
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-800 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-green-900"
                  >
                    Envoyer ma demande
                    <ArrowRight size={18} />
                  </button>
                </form>
              </>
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

            <div className="mt-6 flex items-start gap-3 border-t border-green-800 pt-5">
              <ClipboardList
                size={19}
                className="mt-1 shrink-0 text-green-300"
              />
              <div>
                <p className="font-semibold text-white">
                  {appointments.length} demande(s) enregistrée(s)
                </p>
                <p className="mt-1 text-xs leading-5 text-green-200">
                  Enregistrées localement sur cet appareil.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Appointments;
