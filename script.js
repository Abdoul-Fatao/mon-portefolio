emailjs.init("E-VwPz2AhVkkKgokh"); // ta vraie clé publique 
document.querySelector(".formulaire").addEventListener("submit", function(e) { 
  e.preventDefault(); 
  emailjs.send("service_jtkqp59", "template_s4yb599", { 
    name: document.getElementById("name").value, 
    email: document.getElementById("email").value, 
    objet: document.getElementById("objet").value, 
    message: document.getElementById("message").value 
  }) 
  .then(() => { 
    alert("Message envoyé avec succès !"); 
  }) 
  .catch(error => { 
    alert("Erreur : " + JSON.stringify(error)); 
  }); 
});



const heure = new Date().getHours();
const salutation = heure < 12 ? "Bonjour" : heure < 18 ? "Bon après-midi" : "Bonsoir";
document.querySelector(".hello").textContent = `${salutation}, je suis GUINGANI Abdoul Fatao`;


// ===== GESTION DU THÈME SOMBRE/CLAIR =====
// --- DARK MODE TOGGLE --- //

const toggleTheme = () => {
    const themeButton = document.querySelector('.theme-toggle');
    document.body.classList.toggle("dark-theme");

    // Sauvegarde du thème dans le localStorage
    if (document.body.classList.contains("dark-theme")) {
        themeButton.textContent = '☀️';
        localStorage.setItem("theme", "dark");
    } else {
        themeButton.textContent = '🌙';
        localStorage.setItem("theme", "light");
    }
};

// --- APPLICATION AUTOMATIQUE AU CHARGEMENT --- //

window.onload = () => {
    const savedTheme = localStorage.getItem("theme");
    const themeButton = document.querySelector('.theme-toggle');

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        themeButton.textContent = '☀️';
    }
};




