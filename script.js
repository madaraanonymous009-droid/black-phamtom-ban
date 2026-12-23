
// ==================================
// BLACK PHANTOM - SECURITY SYSTEM
// ==================================

const PASSWORD = "MADARA+1";

// Remplace par le vrai numéro WhatsApp de l'administrateur
// Format international sans +, sans espace.
const ADMIN_WHATSAPP = "2250000000000";

// ==================================
// CONNEXION AU PORTAIL
// ==================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const passwordInput = document.getElementById("password");
    const errorMessage = document.getElementById("error");
    const loginPage = document.querySelector(".hero");
    const siteContent = document.getElementById("siteContent");

    if (passwordInput.value === PASSWORD) {
      if (loginPage) loginPage.hidden = true;
      if (siteContent) siteContent.hidden = false;

      if (errorMessage) errorMessage.textContent = "";
    } else {
      if (errorMessage) {
        errorMessage.textContent = "ACCÈS REFUSÉ — MOT DE PASSE INCORRECT";
      }

      passwordInput.value = "";
      passwordInput.focus();
    }
  });
}

// ==================================
// ENVOI D'UN SIGNALEMENT WHATSAPP
// ==================================

const reportForm = document.getElementById("reportForm");

if (reportForm) {
  reportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const number = document.getElementById("whatsappNumber").value.trim();
    const reason = document.getElementById("reason").value;
    const details = document.getElementById("details").value.trim();

    if (!number || !reason || !details) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    const message =
      "🛡️ BLACK PHANTOM - SIGNALEMENT\n\n" +
      "📱 Numéro signalé : " + number + "\n" +
      "⚠️ Motif : " + reason + "\n" +
      "📝 Détails : " + details + "\n\n" +
      "Merci de vérifier ce signalement.";

    const whatsappURL =
      "https://wa.me/" +
      ADMIN_WHATSAPP +
      "?text=" +
      encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
  });
}
