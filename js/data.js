/* =====================================================================
   TES DONNÉES
   C'est LE SEUL fichier à modifier pour mettre ton site à jour.

   • Les photos vont dans le dossier  images/  (voir LISEZ-MOI.md)
   • Si "recto" ou "image" est vide "", une tache d'aquarelle s'affiche à la place
   • "pays" = code à 2 lettres (FR, DE, JP, US, NL, CH, TW, CA, RU, UA, FI, HK...)
     → liste : https://fr.wikipedia.org/wiki/ISO_3166-1_alpha-2
   • Dates au format "AAAA-MM-JJ"  (ex : "2026-12-11")
   • N'oublie pas la virgule entre chaque { ... }
   ===================================================================== */

const CONFIG = {
  logo: "mii.eu",                              // ← le nom en haut à gauche
  prenom: "Miriana",
  titre: "Carnet de créativité",
  sousTitre: "postcrossing · échanges · aquarelles · papier",
  postcrossingPseudo: "miieuu298",              // ← ton pseudo Postcrossing (pour le lien)
  email: "",                                    // ← ou laisse "" pour cacher
  instagram: "",                                // ← ex: "mon_insta" ou "" pour cacher
  adresseTexte: "Écris-moi une carte — j'adore trouver des surprises dans ma boîte aux lettres."
};

/* =====================================================================
   POSTCROSSING
   type : "recue" ou "envoyee"
   membre : le pseudo Postcrossing de la personne (le lien vers son profil se fait tout seul)
   recto / verso : photos de la carte (facultatif)
   message : ce qu'elle t'a écrit / ce que tu as écrit (facultatif)
   aPropos : quelques mots sur la personne (facultatif)
   ===================================================================== */
const CARTES = [
  /* ---------- reçues ---------- */
  { type: "recue", id: "DE-nouvelle-2026-12-14", membre: "", pays: "DE", envoyeLe: "", recuLe: "2026-12-14", recto: "images/postcrossing/recues/DE-nouvelle-2026-12-14.jpg", verso: "", message: "", aPropos: "" },  // ← mets le vrai n° de carte et le pseudo
  { type: "recue", id: "DE-17386440", membre: "Griseknoen",           pays: "DE", envoyeLe: "2026-12-07", recuLe: "2026-12-11", recto: "images/postcrossing/recues/DE-17386440.jpg", verso: "", message: "", aPropos: "" },
  { type: "recue", id: "DE-17386320", membre: "4Angelika",            pays: "DE", envoyeLe: "2026-12-07", recuLe: "2026-12-11", recto: "images/postcrossing/recues/DE-17386320.jpg", verso: "", message: "", aPropos: "" },
  { type: "recue", id: "CH-919226",   membre: "Nathalie28",           pays: "CH", envoyeLe: "2026-12-07", recuLe: "2026-12-11", recto: "images/postcrossing/recues/CH-919226.jpg", verso: "", message: "", aPropos: "" },
  { type: "recue", id: "NL-6403546",  membre: "daydreams",            pays: "NL", envoyeLe: "2026-11-23", recuLe: "2026-11-29", recto: "images/postcrossing/recues/NL-6403546.jpg", verso: "", message: "", aPropos: "" },
  { type: "recue", id: "NL-6403547",  membre: "Lars_Lawadupe",        pays: "NL", envoyeLe: "2026-11-23", recuLe: "2026-11-29", recto: "images/postcrossing/recues/NL-6403547.jpg", verso: "", message: "", aPropos: "" },
  { type: "recue", id: "US-12944169", membre: "Trata",                pays: "US", envoyeLe: "2026-10-27", recuLe: "2026-11-26", recto: "images/postcrossing/recues/US-12944169.jpg", verso: "", message: "", aPropos: "" },
  { type: "recue", id: "CA-1736921",  membre: "Princessa_iz_multika", pays: "CA", envoyeLe: "2026-10-27", recuLe: "2026-11-17", recto: "images/postcrossing/recues/CA-1736921.jpg", verso: "", message: "", aPropos: "" },
  { type: "recue", id: "TW-4091920",  membre: "yaoling",              pays: "TW", envoyeLe: "2026-10-27", recuLe: "2026-11-11", recto: "images/postcrossing/recues/TW-4091920.jpg", verso: "", message: "", aPropos: "" },
  { type: "recue", id: "DE-17237654", membre: "hepman",               pays: "DE", envoyeLe: "2026-10-27", recuLe: "2026-11-02", recto: "images/postcrossing/recues/DE-17237654.jpg", verso: "", message: "", aPropos: "" },
  { type: "recue", id: "CH-901945",   membre: "Kreativhaexli",        pays: "CH", envoyeLe: "2026-10-01", recuLe: "2026-10-10", recto: "images/postcrossing/recues/CH-901945.jpg", verso: "", message: "", aPropos: "" },
  { type: "recue", id: "DE-17112356", membre: "Husi",                 pays: "DE", envoyeLe: "2026-09-25", recuLe: "2026-10-02", recto: "images/postcrossing/recues/DE-17112356.jpg", verso: "", message: "", aPropos: "" },
  { type: "recue", id: "US-12780351", membre: "AuroraNCSharkTooth",   pays: "US", envoyeLe: "2026-09-01", recuLe: "2026-09-11", recto: "images/postcrossing/recues/US-12780351.jpg", verso: "", message: "", aPropos: "" },

  /* ---------- envoyées ---------- */
  { type: "envoyee", id: "FR-1975639", membre: "Romanta",       pays: "RU", envoyeLe: "2026-12-02", recuLe: "2026-12-09", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1977212", membre: "FoxStefani",    pays: "UA", envoyeLe: "2026-12-05", recuLe: "2026-12-07", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1971480", membre: "DixieLou",      pays: "US", envoyeLe: "2026-11-22", recuLe: "2026-12-05", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1972033", membre: "kastanienbaum", pays: "DE", envoyeLe: "2026-11-23", recuLe: "2026-11-30", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1961592", membre: "Mew",           pays: "TW", envoyeLe: "2026-11-03", recuLe: "2026-11-23", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1961593", membre: "Mina3_623",     pays: "JP", envoyeLe: "2026-11-03", recuLe: "2026-11-21", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1961590", membre: "kastehelmi",    pays: "FI", envoyeLe: "2026-11-03", recuLe: "2026-11-18", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1947786", membre: "Worbsi",        pays: "DE", envoyeLe: "2026-10-02", recuLe: "2026-10-27", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1947793", membre: "andtanger",     pays: "HK", envoyeLe: "2026-10-02", recuLe: "2026-10-26", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1938810", membre: "jlynch9923",    pays: "US", envoyeLe: "2026-09-12", recuLe: "2026-09-25", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1927220", membre: "Mignontini",    pays: "DE", envoyeLe: "2026-08-13", recuLe: "2026-08-31", recto: "", verso: "", message: "", aPropos: "" }
];

/* =====================================================================
   ÉCHANGES DIRECTS  (cartes échangées en dehors de Postcrossing)
   type : "recue" ou "envoyee"
   personne : prénom ou pseudo
   ville : facultatif
   description : la carte en quelques mots (s'affiche sur la vignette)
   aPropos : qui est cette personne, comment vous vous êtes rencontrées…
   lien : son Instagram / profil (facultatif, adresse complète https://...)
   ===================================================================== */
const ECHANGES = [
  { type: "recue", personne: "Salomée", pays: "FR", ville: "Fondettes", date: "2026-12-14",
    recto: "", verso: "",
    description: "Mon tout premier échange direct !",
    aPropos: "",
    lien: "" }
]

/* =====================================================================
   TIMBRES  — ta collection
   pays : code à 2 lettres · annee : facultatif · theme : ce que montre le timbre
   image : photo dans images/timbres/  (ex : "images/timbres/japon-fleurs.jpg")
   Ajoute une ligne par timbre :
   { pays: "JP", annee: 2024, theme: "Fleurs de cerisier", image: "images/timbres/japon-fleurs.jpg" },
   ===================================================================== */
const TIMBRES = [
];

/* ----------------------  AQUARELLES  ---------------------- */
const AQUARELLES = [
  { titre: "Champ de lavande",  date: "2026-11", image: "", description: "Premier essai mouillé sur mouillé" },
  { titre: "Petit renard",       date: "2026-10", image: "", description: "Pour une carte Postcrossing" },
  { titre: "Coucher de soleil",  date: "2026-09", image: "", description: "Dégradé orange et rose" },
  { titre: "Bouquet sauvage",    date: "2026-08", image: "", description: "Coquelicots et bleuets" },
  { titre: "Mer d'été",          date: "2026-07", image: "", description: "Souvenir de vacances" },
  { titre: "Champignons",        date: "2026-06", image: "", description: "Automne en avance" }
];

/* ----------------------  SCRAPBOOKING  ---------------------- */
const SCRAPBOOKING = [
  { titre: "Journal d'automne",   image: "", description: "Feuilles séchées et washi tape" },
  { titre: "Voyage à Lisbonne",   image: "", description: "Tickets, azulejos et souvenirs" },
  { titre: "Page anniversaire",    image: "", description: "Confettis et photos polaroid" },
  { titre: "Spread Postcrossing",  image: "", description: "Mes cartes préférées du mois" },
  { titre: "Mood board pastel",   image: "", description: "Rubans, dentelle et stickers" }
];
