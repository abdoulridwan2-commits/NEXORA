import { useState } from "react";

function AssistantIA() {
  // Stocke les messages échangés dans la conversation.
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Bonjour ! Je suis l'assistant IA de NEXORA. Je peux vous accompagner dans vos réflexions sur la retraite, l'entrepreneuriat et le développement de vos projets. Comment puis-je vous aider ?",
    },
  ]);

  // Stocke le texte actuellement saisi par l'utilisateur.
  const [input, setInput] = useState("");

  // Questions proposées pour aider l'utilisateur à démarrer.
  const suggestions = [
    "Comment préparer ma retraite ?",
    "Comment créer mon entreprise ?",
    "Comment trouver une idée de projet ?",
    "Comment élaborer un business plan ?",
  ];

  // Envoie un message et affiche une réponse de démonstration.
  const handleSend = (event) => {
    event.preventDefault();

    // Empêche l'envoi d'un message vide.
    if (!input.trim()) return;

    // Ajoute le message de l'utilisateur à la conversation.
    const userMessage = {
      role: "user",
      content: input.trim(),
    };

    setMessages((previousMessages) => [...previousMessages, userMessage]);

    // Réponse temporaire : le véritable assistant IA sera connecté plus tard.
    setMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
      {
        role: "assistant",
        content:
          "Merci pour votre question ! Cette fonctionnalité est actuellement en préparation. Bientôt, je pourrai vous proposer des conseils personnalisés grâce à l'intelligence artificielle.",
      },
    ]);

    // Vide le champ après l'envoi.
    setInput("");
  };

  return (
    <div className="min-h-screen bg-[#F5F8F5] p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        {/* En-tête de la page */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-green-700">
            NEXORA / Assistant IA
          </p>

          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Votre assistant intelligent
          </h1>

          <p className="mt-2 text-gray-500">
            Un accompagnement pour préparer votre avenir et développer vos
            projets.
          </p>
        </div>

        {/* Carte principale de conversation */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {/* En-tête de la conversation */}
          <div className="flex items-center gap-4 border-b border-gray-100 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-800 text-xl font-bold text-white">
              N
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">Assistant NEXORA</h2>

              <p className="text-sm text-green-700">Version de démonstration</p>
            </div>
          </div>

          {/* Zone d'affichage des messages */}
          <div className="flex min-h-[400px] flex-col gap-5 p-5 md:p-8">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-5 py-4 text-sm leading-7 ${
                    message.role === "user"
                      ? "bg-green-800 text-white"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}
          </div>

          {/* Suggestions de questions */}
          <div className="border-t border-gray-100 px-5 py-5">
            <p className="mb-3 text-sm font-semibold text-gray-700">
              Quelques idées pour commencer
            </p>

            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setInput(suggestion)}
                  className="rounded-full border border-green-200 px-4 py-2 text-sm text-green-800 transition hover:bg-green-50"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          {/* Formulaire d'envoi d'un message */}
          <form
            onSubmit={handleSend}
            className="flex gap-3 border-t border-gray-100 p-5"
          >
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Posez votre question à NEXORA..."
              className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-green-700"
            />

            <button
              type="submit"
              className="rounded-xl bg-green-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-900"
            >
              Envoyer
            </button>
          </form>
        </div>

        {/* Avertissement sur la version actuelle */}
        <p className="mt-4 text-center text-xs text-gray-400">
          Les réponses affichées sont provisoires. L'assistant IA sera connecté
          ultérieurement.
        </p>
      </div>
    </div>
  );
}

export default AssistantIA;
