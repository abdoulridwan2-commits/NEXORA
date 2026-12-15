import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  CalendarDays,
  Users,
  MessageCircle,
  Search,
  Menu,
  X,
  Send,
  Paperclip,
  MoreVertical,
  Phone,
  Video,
  ArrowLeft,
} from "lucide-react";

// Conversations de démonstration.
// Ces données seront remplacées par les vraies conversations du backend.
const initialConversations = [
  {
    id: 1,
    name: "Afi Mensah",
    project: "Projet de transformation du manioc",
    avatar: "AM",
    lastMessage: "Merci pour vos conseils, expert.",
    time: "10:42",
    unread: 2,
    online: true,
    messages: [
      {
        id: 1,
        sender: "them",
        text: "Bonjour expert, j'aimerais avoir votre avis sur mon projet.",
        time: "09:30",
      },
      {
        id: 2,
        sender: "me",
        text: "Bonjour Afi ! Bien sûr. Pouvez-vous me présenter votre idée ?",
        time: "09:35",
      },
      {
        id: 3,
        sender: "them",
        text: "Je souhaite transformer le manioc en farine et la commercialiser.",
        time: "10:15",
      },
      {
        id: 4,
        sender: "me",
        text: "C'est une idée intéressante. Il faudra notamment étudier le marché et les coûts de production.",
        time: "10:25",
      },
      {
        id: 5,
        sender: "them",
        text: "Merci pour vos conseils, expert.",
        time: "10:42",
      },
    ],
  },
  {
    id: 2,
    name: "Komlan Dossou",
    project: "Élevage de volailles",
    avatar: "KD",
    lastMessage: "Je vous enverrai le document demain.",
    time: "Hier",
    unread: 0,
    online: false,
    messages: [
      {
        id: 1,
        sender: "them",
        text: "Bonjour, j'ai avancé sur mon projet d'élevage.",
        time: "14:10",
      },
      {
        id: 2,
        sender: "me",
        text: "Très bien ! N'hésitez pas à me partager votre document.",
        time: "14:20",
      },
      {
        id: 3,
        sender: "them",
        text: "Je vous enverrai le document demain.",
        time: "14:35",
      },
    ],
  },
  {
    id: 3,
    name: "Ama Koffi",
    project: "Commerce de produits locaux",
    avatar: "AK",
    lastMessage: "D'accord, merci beaucoup.",
    time: "Lun.",
    unread: 0,
    online: true,
    messages: [
      {
        id: 1,
        sender: "me",
        text: "Avez-vous pu identifier vos premiers clients ?",
        time: "11:00",
      },
      {
        id: 2,
        sender: "them",
        text: "Oui, j'ai déjà quelques contacts intéressés.",
        time: "11:20",
      },
      {
        id: 3,
        sender: "them",
        text: "D'accord, merci beaucoup.",
        time: "11:25",
      },
    ],
  },
];

function ExpertMessages() {
  const location = useLocation();

  // États de l'interface.
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(1);
  const [newMessage, setNewMessage] = useState("");
  const [conversations, setConversations] = useState(initialConversations);

  // Conversation actuellement sélectionnée.
  const selectedConversation = conversations.find(
    (conversation) => conversation.id === selectedId,
  );

  // Filtrer les conversations selon le nom ou le projet.
  const filteredConversations = conversations.filter((conversation) => {
    const searchText = search.toLowerCase();

    return (
      conversation.name.toLowerCase().includes(searchText) ||
      conversation.project.toLowerCase().includes(searchText)
    );
  });

  // Ajouter un message à la conversation sélectionnée.
  const handleSendMessage = (event) => {
    event.preventDefault();

    if (!newMessage.trim() || !selectedConversation) return;

    const message = {
      id: Date.now(),
      sender: "me",
      text: newMessage.trim(),
      time: new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setConversations((previousConversations) =>
      previousConversations.map((conversation) =>
        conversation.id === selectedId
          ? {
              ...conversation,
              messages: [...conversation.messages, message],
              lastMessage: message.text,
              time: message.time,
            }
          : conversation,
      ),
    );

    // Vider le champ après l'envoi.
    setNewMessage("");
  };

  // Marquer une conversation comme lue lors de sa sélection.
  const handleSelectConversation = (id) => {
    setSelectedId(id);

    setConversations((previousConversations) =>
      previousConversations.map((conversation) =>
        conversation.id === id ? { ...conversation, unread: 0 } : conversation,
      ),
    );
  };

  // Liens de navigation de l'espace expert.
  const navigation = [
    {
      name: "Tableau de bord",
      path: "/expert/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Mon profil",
      path: "/expert/profile",
      icon: UserRound,
    },
    {
      name: "Rendez-vous",
      path: "/expert/appointments",
      icon: CalendarDays,
    },
    {
      name: "Bénéficiaires",
      path: "/expert/beneficiaries",
      icon: Users,
    },
    {
      name: "Messagerie",
      path: "/expert/messages",
      icon: MessageCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F8F5] text-gray-800">
      {/* Menu mobile : bouton d'ouverture */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed left-4 top-4 z-40 rounded-xl bg-white p-3 shadow-lg lg:hidden"
        aria-label="Ouvrir le menu"
      >
        <Menu size={22} />
      </button>

      {/* Fond sombre lorsque le menu mobile est ouvert */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Barre latérale de navigation */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col bg-[#123D2C] text-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-7 py-7">
          <Link
            to="/expert/dashboard"
            className="text-2xl font-bold tracking-wide"
          >
            NEXORA<span className="text-green-400">.</span>
            <p className="mt-1 text-xs font-normal text-green-200">
              Espace expert
            </p>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
            aria-label="Fermer le menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-7">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  active
                    ? "bg-green-500 text-white shadow-lg"
                    : "text-green-100 hover:bg-white/10"
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-5">
          <p className="text-sm text-green-200">Connecté en tant que</p>
          <p className="mt-1 font-semibold">Expert NEXORA</p>
          <Link
            to="/"
            className="mt-4 block text-sm text-green-200 hover:text-white"
          >
            Retour au site
          </Link>
        </div>
      </aside>

      {/* Contenu principal */}
      <main className="min-h-screen lg:ml-72">
        {/* En-tête */}
        <header className="flex flex-col gap-2 border-b border-gray-100 bg-white px-6 py-6 pl-20 sm:px-8 sm:pl-24 lg:pl-8">
          <p className="text-sm text-gray-500">Espace expert / Messagerie</p>
          <h1 className="text-2xl font-bold text-[#123D2C] sm:text-3xl">
            Messagerie
          </h1>
          <p className="text-sm text-gray-500">
            Échangez directement avec les bénéficiaires que vous accompagnez.
          </p>
        </header>

        {/* Zone de messagerie */}
        <section className="p-4 sm:p-6 lg:p-8">
          <div className="grid h-[calc(100vh-190px)] min-h-[600px] grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm md:grid-cols-[320px_minmax(0,1fr)]">
            {/* Liste des conversations */}
            <div
              className={`flex flex-col border-r border-gray-100 ${
                selectedConversation ? "hidden md:flex" : "flex"
              }`}
            >
              <div className="border-b border-gray-100 p-5">
                <h2 className="text-lg font-bold text-[#123D2C]">
                  Conversations
                </h2>

                <div className="relative mt-4">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Rechercher une conversation..."
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-3 text-sm outline-none focus:border-green-600"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {filteredConversations.length > 0 ? (
                  filteredConversations.map((conversation) => (
                    <button
                      key={conversation.id}
                      onClick={() => handleSelectConversation(conversation.id)}
                      className={`flex w-full items-start gap-3 border-b border-gray-100 p-4 text-left transition hover:bg-green-50 ${
                        selectedId === conversation.id ? "bg-green-50" : ""
                      }`}
                    >
                      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 font-bold text-green-800">
                        {conversation.avatar}
                        {conversation.online && (
                          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate font-semibold text-gray-800">
                            {conversation.name}
                          </p>
                          <span className="shrink-0 text-xs text-gray-400">
                            {conversation.time}
                          </span>
                        </div>

                        <p className="truncate text-xs text-green-700">
                          {conversation.project}
                        </p>

                        <div className="mt-1 flex items-center justify-between gap-2">
                          <p className="truncate text-sm text-gray-500">
                            {conversation.lastMessage}
                          </p>

                          {conversation.unread > 0 && (
                            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-green-600 px-1 text-xs text-white">
                              {conversation.unread}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  ))
                ) : (
                  <p className="p-5 text-center text-sm text-gray-500">
                    Aucune conversation trouvée.
                  </p>
                )}
              </div>
            </div>

            {/* Fenêtre de discussion */}
            <div
              className={`flex min-w-0 flex-col ${
                selectedConversation ? "flex" : "hidden md:flex"
              }`}
            >
              {selectedConversation ? (
                <>
                  {/* Informations du bénéficiaire */}
                  <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4 sm:px-6">
                    <div className="flex min-w-0 items-center gap-3">
                      <button
                        onClick={() => setSelectedId(null)}
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 md:hidden"
                        aria-label="Retour aux conversations"
                      >
                        <ArrowLeft size={20} />
                      </button>

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 font-bold text-green-800">
                        {selectedConversation.avatar}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-gray-800">
                          {selectedConversation.name}
                        </h3>
                        <p className="truncate text-xs text-gray-500">
                          {selectedConversation.online
                            ? "En ligne"
                            : "Hors ligne"}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1 text-gray-500">
                      <button
                        className="rounded-lg p-2 hover:bg-gray-100"
                        aria-label="Appeler"
                        title="Appeler (bientôt disponible)"
                      >
                        <Phone size={19} />
                      </button>
                      <button
                        className="rounded-lg p-2 hover:bg-gray-100"
                        aria-label="Appel vidéo"
                        title="Appel vidéo (bientôt disponible)"
                      >
                        <Video size={19} />
                      </button>
                      <button
                        className="rounded-lg p-2 hover:bg-gray-100"
                        aria-label="Plus d'options"
                      >
                        <MoreVertical size={19} />
                      </button>
                    </div>
                  </div>

                  {/* Sujet du projet */}
                  <div className="border-b border-gray-100 bg-green-50/70 px-5 py-3">
                    <p className="text-xs text-gray-500">Projet accompagné</p>
                    <p className="text-sm font-semibold text-green-900">
                      {selectedConversation.project}
                    </p>
                  </div>

                  {/* Historique des messages */}
                  <div className="flex-1 space-y-4 overflow-y-auto bg-[#FAFCFA] p-4 sm:p-6">
                    {selectedConversation.messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.sender === "me"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-4 py-3 sm:max-w-[75%] ${
                            message.sender === "me"
                              ? "rounded-br-sm bg-[#155B3B] text-white"
                              : "rounded-bl-sm border border-gray-100 bg-white text-gray-800 shadow-sm"
                          }`}
                        >
                          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                            {message.text}
                          </p>
                          <p
                            className={`mt-2 text-right text-[10px] ${
                              message.sender === "me"
                                ? "text-green-100"
                                : "text-gray-400"
                            }`}
                          >
                            {message.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Formulaire d'envoi */}
                  <form
                    onSubmit={handleSendMessage}
                    className="flex items-center gap-2 border-t border-gray-100 bg-white p-3 sm:p-4"
                  >
                    <button
                      type="button"
                      className="hidden rounded-lg p-2 text-gray-400 hover:bg-gray-100 sm:block"
                      title="Pièce jointe (bientôt disponible)"
                    >
                      <Paperclip size={20} />
                    </button>

                    <input
                      type="text"
                      value={newMessage}
                      onChange={(event) => setNewMessage(event.target.value)}
                      placeholder="Écrire un message..."
                      className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-green-600"
                    />

                    <button
                      type="submit"
                      disabled={!newMessage.trim()}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-700 text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label="Envoyer le message"
                    >
                      <Send size={19} />
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                  <MessageCircle size={45} className="text-green-600" />
                  <h3 className="mt-4 text-lg font-bold text-[#123D2C]">
                    Sélectionnez une conversation
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-gray-500">
                    Choisissez un bénéficiaire dans la liste pour consulter vos
                    échanges.
                  </p>
                </div>
              )}
            </div>
          </div>

          <p className="mt-3 text-xs text-gray-400">
            Version de démonstration : les messages ne sont pas encore
            enregistrés dans une base de données.
          </p>
        </section>
      </main>
    </div>
  );
}

export default ExpertMessages;
