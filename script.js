// Validation simple du formulaire
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  let prenom = document.getElementById("prenom").value.trim();
  let nom = document.getElementById("nom").value.trim();
  let sujet = document.getElementById("sujet").value.trim();
  let message = document.getElementById("message").value.trim();

  if (prenom === "" || nom === "" || sujet === "" || message === "") {
    alert("Veuillez remplir tous les champs !");
  } else {
    alert("Merci " + prenom + " " + nom + "! Votre message a été envoyé.");
    document.getElementById("contactForm").reset();
  }
});