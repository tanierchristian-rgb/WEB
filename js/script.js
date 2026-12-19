console.log("script charge");

const body = document.querySelector("body");
const bouton = document.querySelector(".btn-sombre");

console.log(body);
console.log(bouton);

function basculer() {
    body.classList.toggle("sombre");

    if (body.classList.contains("sombre")) {
        bouton.textContent = "Mode clair";
    } else {
        bouton.textContent = "Mode sombre";
    }
}

if (bouton) {
    bouton.addEventListener("click", basculer);
}

const heure = new Date().getHours();
let message;

if (heure < 12) {
    message = "Bonjour";
} else if (heure < 18) {
    message = "Bon après-midi";
} else {
    message = "Bonsoir";
}
console.log(message);

const titreA = document.querySelector("#titre-accueil");
if (titreA) {
    titreA.textContent = `${message}, bienvenue dans mon protfolio !`;
}

const projets = ["Portfolio responsive", "A venir...", "A venir..."];
const titreProjets = document.querySelector("#titre-projets");

if (titreProjets) {
    titreProjets.textContent = `Mes projets (${projets.length})`;
}
