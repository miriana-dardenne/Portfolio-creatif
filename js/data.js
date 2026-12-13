/* =====================================================================
   ✿  TES DONNÉES  ✿
   C'est LE SEUL fichier que tu as besoin de modifier pour mettre ton
   site à jour. Ajoute, enlève ou change les lignes entre { }.

   • Les photos vont dans le dossier  images/  (voir LISEZ-MOI.md)
   • Si "image" est vide "", une jolie carte colorée s'affiche à la place
   • "pays" = code à 2 lettres du pays (FR, DE, JP, US, BR, FI, RU, CN...)
     → liste complète : https://fr.wikipedia.org/wiki/ISO_3166-1_alpha-2
   • N'oublie pas la virgule entre chaque { ... }
   ===================================================================== */

const CONFIG = {
  prenom: "Mon Atelier",                       // ← ton prénom ou pseudo
  titre: "Portfolio de la créativité",
  sousTitre: "cartes postales · timbres · scrapbooking · aquarelles",
  postcrossingPseudo: "ton-pseudo",             // ← ton pseudo Postcrossing
  email: "ton.email@exemple.com",               // ← ou "" pour cacher
  instagram: "",                                // ← ex: "mon_insta" ou "" pour cacher
  adresseTexte: "Écris-moi une carte, j'adore les surprises dans ma boîte aux lettres ✉"
};

/* ----------------------  POSTCROSSING  ---------------------- */
/* type: "recue" ou "envoyee"
   recto = photo du devant, verso = photo du dos (facultatif)           */
const CARTES = [
  { type: "recue",   id: "JP-1234567", pays: "JP", date: "2026-11-02", recto: "", verso: "", message: "Une carte de Kyoto avec des érables rouges 🍁" },
  { type: "recue",   id: "DE-9876543", pays: "DE", date: "2026-10-18", recto: "", verso: "", message: "Un château de Bavière sous la neige" },
  { type: "recue",   id: "FI-555123",  pays: "FI", date: "2026-09-30", recto: "", verso: "", message: "Moomins et aurores boréales ✨" },
  { type: "recue",   id: "US-8812345", pays: "US", date: "2026-09-12", recto: "", verso: "", message: "Un phare du Maine" },
  { type: "recue",   id: "BR-221100",  pays: "BR", date: "2026-08-21", recto: "", verso: "", message: "Des perroquets multicolores 🦜" },
  { type: "envoyee", id: "FR-3456789", pays: "RU", date: "2026-11-20", recto: "", verso: "", message: "Ma carte de Bretagne avec les phares" },
  { type: "envoyee", id: "FR-3456790", pays: "CA", date: "2026-11-05", recto: "", verso: "", message: "Une aquarelle faite par moi !" },
  { type: "envoyee", id: "FR-3456791", pays: "AU", date: "2026-10-27", recto: "", verso: "", message: "La tour Eiffel version vintage" },
  { type: "envoyee", id: "FR-3456792", pays: "JP", date: "2026-10-01", recto: "", verso: "", message: "Des macarons de toutes les couleurs" }
];

/* ----------------------  TIMBRES  ---------------------- */
const TIMBRES = [
  { pays: "JP", annee: 2024, theme: "Fleurs de cerisier",  image: "" },
  { pays: "FI", annee: 2023, theme: "Oiseaux du Nord",      image: "" },
  { pays: "DE", annee: 2025, theme: "Châteaux",             image: "" },
  { pays: "US", annee: 2022, theme: "Parcs nationaux",      image: "" },
  { pays: "BR", annee: 2024, theme: "Faune tropicale",      image: "" },
  { pays: "NL", annee: 2023, theme: "Tulipes",              image: "" },
  { pays: "CN", annee: 2025, theme: "Année du serpent",     image: "" },
  { pays: "TW", annee: 2024, theme: "Thé et montagnes",     image: "" }
];

/* ----------------------  AQUARELLES  ---------------------- */
const AQUARELLES = [
  { titre: "Champ de lavande",  date: "2026-11", image: "", description: "Premier essai mouillé sur mouillé 💜" },
  { titre: "Petit renard",       date: "2026-10", image: "", description: "Pour une carte Postcrossing" },
  { titre: "Coucher de soleil",  date: "2026-09", image: "", description: "Dégradé orange et rose" },
  { titre: "Bouquet sauvage",    date: "2026-08", image: "", description: "Coquelicots et bleuets" },
  { titre: "Mer d'été",          date: "2026-07", image: "", description: "Souvenir de vacances" },
  { titre: "Champignons",        date: "2026-06", image: "", description: "Automne en avance 🍄" }
];

/* ----------------------  SCRAPBOOKING  ---------------------- */
const SCRAPBOOKING = [
  { titre: "Journal d'automne",   image: "", description: "Feuilles séchées et washi tape" },
  { titre: "Voyage à Lisbonne",   image: "", description: "Tickets, azulejos et souvenirs" },
  { titre: "Page anniversaire",    image: "", description: "Confettis et photos polaroid" },
  { titre: "Spread Postcrossing",  image: "", description: "Mes cartes préférées du mois" },
  { titre: "Mood board pastel",   image: "", description: "Rubans, dentelle et stickers" }
];
