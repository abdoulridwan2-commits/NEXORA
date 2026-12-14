import { useState } from "react";
import {
  Bell,
  CalendarDays,
  BriefcaseBusiness,
  Lightbulb,
  CheckCheck,
  Trash2,
  BellRing,
} from "lucide-react";

// Composant principal de la page Notifications.
function Notifications() {
  // Notifications de démonstration : elles ne viennent pas encore d'une base de données.
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Bienvenue sur NEXORA",
      message:
        "Votre espace personnel est prêt. Complétez votre profil pour commencer.",
      date: "Aujourd'hui",
      category: "Compte",
      icon: BellRing,
      read: false,
    },
    {
      id: 2,
      title: "Préparez votre avenir",
      message: "Pensez à consulter votre espace de préparation à la retraite.",
      date: "Hier",
      category: "Retraite",
      icon: CalendarDays,
      read: false,
    },
    {
      id: 3,
      title: "Explorez les opportunités",
      message:
        "Découvrez les opportunités entrepreneuriales disponibles sur NEXORA.",
      date: "Il y a 2 jours",
      category: "Opportunité",
      icon: Lightbulb,
      read: true,
    },
    {
      id: 4,
      title: "Suivez vos projets",
      message: "Pensez à mettre à jour l'avancement de vos projets.",
      date: "Il y a 3 jours",
      category: "Projet",
      icon: BriefcaseBusiness,
      read: true,
    },
  ]);

  // Compte les notifications qui ne sont pas encore lues.
  const unreadCount = notifications.filter(
    (notification) => !notification.read,
  ).length;

  // Marque une seule notification comme lue grâce à son identifiant.
  const markAsRead = (id) => {
    setNotifications((previousNotifications) =>
      previousNotifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification,
      ),
    );
  };

  // Marque toutes les notifications comme lues.
  const markAllAsRead = () => {
    setNotifications((previousNotifications) =>
      previousNotifications.map((notification) => ({
        ...notification,
        read: true,
      })),
    );
  };

  // Supprime une notification de la liste.
  const deleteNotification = (id) => {
    setNotifications((previousNotifications) =>
      previousNotifications.filter((notification) => notification.id !== id),
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F8F5] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        {/* En-tête de la page */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold text-green-700">
              ESPACE PERSONNEL
            </p>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Notifications
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Retrouvez ici les informations importantes de votre espace NEXORA.
            </p>
          </div>

          {/* Affiche le nombre de notifications non lues. */}
          <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm">
            <Bell className="text-green-700" size={20} />
            <span className="text-sm font-semibold text-gray-800">
              {unreadCount} non lue(s)
            </span>
          </div>
        </div>

        {/* Titre de la liste et action globale. */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold text-gray-900">
            Toutes les notifications
          </h2>

          <button
            type="button"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-950 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <CheckCheck size={17} />
            Tout marquer comme lu
          </button>
        </div>

        {/* Liste des notifications. */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {notifications.length > 0 ? (
            notifications.map((notification) => {
              // Récupère l'icône correspondant à la notification.
              const Icon = notification.icon;

              return (
                <div
                  key={notification.id}
                  className={`flex flex-col gap-4 border-b border-gray-100 p-5 last:border-b-0 sm:flex-row sm:items-start ${
                    !notification.read ? "bg-green-50/60" : "bg-white"
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-start gap-4">
                    <div className="shrink-0 rounded-xl bg-green-100 p-3 text-green-800">
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-gray-900">
                          {notification.title}
                        </h3>

                        {/* Le point vert indique une notification non lue. */}
                        {!notification.read && (
                          <span className="h-2 w-2 rounded-full bg-green-600" />
                        )}
                      </div>

                      <p className="mt-1 text-sm leading-6 text-gray-600">
                        {notification.message}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-gray-400">
                        <span>{notification.date}</span>
                        <span>•</span>
                        <span>{notification.category}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions individuelles. */}
                  <div className="flex shrink-0 items-center gap-4 pl-14 sm:pl-0">
                    {!notification.read && (
                      <button
                        type="button"
                        onClick={() => markAsRead(notification.id)}
                        className="text-xs font-semibold text-green-800 hover:underline"
                      >
                        Marquer comme lue
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => deleteNotification(notification.id)}
                      aria-label="Supprimer cette notification"
                      className="text-gray-400 transition hover:text-red-600"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            // Message affiché lorsque toutes les notifications sont supprimées.
            <div className="px-5 py-16 text-center">
              <Bell className="mx-auto mb-4 text-gray-300" size={38} />
              <h3 className="font-semibold text-gray-900">
                Aucune notification
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Vous êtes à jour. Rien à signaler pour le moment.
              </p>
            </div>
          )}
        </div>

        {/* Précise que les données sont encore fictives. */}
        <p className="mt-5 text-xs leading-5 text-gray-400">
          Les notifications affichées sont des exemples de démonstration. Elles
          ne sont pas encore reliées à un système réel de notifications.
        </p>
      </div>
    </div>
  );
}

// IMPORTANT : cet export permet à App.jsx d'importer le composant.
export default Notifications;
