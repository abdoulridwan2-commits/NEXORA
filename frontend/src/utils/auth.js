function handleSubmit(event) {
  event.preventDefault();

  setError("");

  if (!email.trim()) {
    setError("Veuillez saisir votre adresse e-mail.");
    return;
  }

  if (!password.trim()) {
    setError("Veuillez saisir votre mot de passe.");
    return;
  }

  setIsLoading(true);

  try {
    // Vérifie les identifiants et crée la session.
    const user = loginAccount(email, password);

    // Redirige selon le type de compte enregistré.
    if (role === "expert") {
      navigate("/expert/dashboard");
    } else if (user.profile === "actif" || user.profile === "retraite") {
      navigate("/dashboard");
    } else {
      setError("Votre compte ne possède pas un profil utilisateur valide.");
      setIsLoading(false);
    }
  } catch (error) {
    setError(error.message);
    setIsLoading(false);
  }
}
