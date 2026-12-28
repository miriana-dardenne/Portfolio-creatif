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
   region : la région / l'État / le Land de la personne (ex : "Bavière", "Saxe-Anhalt", "California") — facultatif.
            Pour l'Allemagne et les États-Unis, la région se colore sur la carte détaillée.
   theme : Noël, Paysage, Ville, Art, Monument, Animaux… (facultatif)
   ===================================================================== */
const CARTES = [
  /* ---------- reçues ---------- */
  { type: "recue", id: "DE-17386319", membre: "", pays: "DE", region: "", theme: "Noël", envoyeLe: "2026-12-08", recuLe: "2026-12-14", recto: "images/postcrossing/recues/DE-17386319.jpg", verso: "images/postcrossing/recues/DE-17386319-verso.jpg", message: "Margot, d'une ville moyenne, vit avec son chien (-2°C). Joyeux Noël et meilleurs vœux pour 2027 !", aPropos: "" },
  { type: "recue", id: "AU-1118064", membre: "", pays: "AU", region: "Australie-Méridionale", theme: "Noël", envoyeLe: "2026-11-24", recuLe: "2026-12-15", recto: "images/postcrossing/recues/AU-1118064.jpg", verso: "images/postcrossing/recues/AU-1118064-verso.jpg", message: "La famille Klemm, de Berri en Australie-Méridionale, au bord du fleuve Murray (25°C, printemps ensoleillé). Ils ont découvert Postcrossing grâce à un groupe de loisirs créatifs.", aPropos: "" },  // ← date de réception à vérifier
  { type: "recue", id: "AT-917916", membre: "", pays: "AT", region: "", theme: "Noël", envoyeLe: "", recuLe: "2026-12-15", recto: "images/postcrossing/recues/AT-917916.jpg", verso: "images/postcrossing/recues/AT-917916-verso.jpg", message: "Erika : Merry Christmas and a Happy New Year !", aPropos: "" },  // ← date de réception à vérifier
  { type: "recue", id: "DE-17386440", membre: "Griseknoen",           pays: "DE", region: "Saxe-Anhalt", theme: "Noël", envoyeLe: "2026-12-07", recuLe: "2026-12-11", recto: "images/postcrossing/recues/DE-17386440.jpg", verso: "images/postcrossing/recues/DE-17386440-verso.jpg", message: "Susanne, de Halle, en Allemagne centrale (0°C). Elle a une boîte pleine de cartes et aimerait se mettre au scrapbooking.", aPropos: "" },
  { type: "recue", id: "DE-17386320", membre: "4Angelika",            pays: "DE", region: "", theme: "Noël", envoyeLe: "2026-12-07", recuLe: "2026-12-11", recto: "images/postcrossing/recues/DE-17386320.jpg", verso: "images/postcrossing/recues/DE-17386320-verso.jpg", message: "Une carte couverte de stickers de Noël, avec ses vœux pour les fêtes et les marchés de Noël.", aPropos: "" },
  { type: "recue", id: "CH-919226",   membre: "Nathalie28",           pays: "CH", region: "", theme: "Noël", envoyeLe: "2026-12-07", recuLe: "2026-12-11", recto: "images/postcrossing/recues/CH-919226.jpg", verso: "", message: "", aPropos: "" },
  { type: "recue", id: "NL-6403546",  membre: "daydreams",            pays: "NL", region: "", theme: "Ville", envoyeLe: "2026-11-23", recuLe: "2026-11-29", recto: "images/postcrossing/recues/NL-6403546.jpg", verso: "images/postcrossing/recues/NL-6403546-verso.jpg", message: "Ellen, des Pays-Bas. Son passe-temps préféré : la lecture. Happy Postcrossing !", aPropos: "" },
  { type: "recue", id: "NL-6403547",  membre: "Lars_Lawadupe",        pays: "NL", region: "Overijssel", theme: "Art", envoyeLe: "2026-11-23", recuLe: "2026-11-29", recto: "images/postcrossing/recues/NL-6403547.jpg", verso: "images/postcrossing/recues/NL-6403547-verso.jpg", message: "Bonjour de Zwolle (6°C). Il est venu en France en 1988, à 21 ans : il aime la langue, mais la trouve difficile à parler.", aPropos: "" },
  { type: "recue", id: "US-12944169", membre: "Trata",                pays: "US", region: "New Hampshire", theme: "Paysage", envoyeLe: "2026-10-27", recuLe: "2026-11-26", recto: "images/postcrossing/recues/US-12944169.jpg", verso: "images/postcrossing/recues/US-12944169-verso.jpg", message: "Lys, du New Hampshire, vit avec son caniche noir et son chat tigré. Les lacs de la carte sont les plus proches de chez elle ; elle fait des albums inspirés des vieilles cartes postales.", aPropos: "" },
  { type: "recue", id: "CA-1736921",  membre: "Princessa_iz_multika", pays: "CA", region: "", theme: "Paysage", envoyeLe: "2026-10-27", recuLe: "2026-11-17", recto: "images/postcrossing/recues/CA-1736921.jpg", verso: "images/postcrossing/recues/CA-1736921-verso.jpg", message: "Bonjour du Canada ! Elle espère que la carte t'apportera un petit moment de joie.", aPropos: "" },
  { type: "recue", id: "TW-4091920",  membre: "yaoling",              pays: "TW", region: "", theme: "Ville", envoyeLe: "2026-10-27", recuLe: "2026-11-11", recto: "images/postcrossing/recues/TW-4091920.jpg", verso: "images/postcrossing/recues/TW-4091920-verso.jpg", message: "Bonjour de Taïwan ! La carte montre Keelung, une jolie ville portuaire du nord de l'île, et son phare.", aPropos: "" },
  { type: "recue", id: "DE-17237654", membre: "hepman",               pays: "DE", region: "Rhénanie-du-Nord-Westphalie", theme: "Art", envoyeLe: "2026-10-27", recuLe: "2026-11-02", recto: "images/postcrossing/recues/DE-17237654.jpg", verso: "images/postcrossing/recues/DE-17237654-verso.jpg", message: "Lothar, de Wuppertal (360 000 habitants) : une ville verte entourée de barrages, connue pour son train suspendu.", aPropos: "" },
  { type: "recue", id: "CH-901945",   membre: "Kreativhaexli",        pays: "CH", region: "Berne", theme: "Paysage", envoyeLe: "2026-10-01", recuLe: "2026-10-10", recto: "images/postcrossing/recues/CH-901945.jpg", verso: "images/postcrossing/recues/CH-901945-verso.jpg", message: "Pour la Journée mondiale de la carte postale ! Elle vit en famille à Oberhofen, un village au bord du lac de Thoune, avec un vieux château et une vue sur le lac et les montagnes.", aPropos: "" },
  { type: "recue", id: "DE-17112356", membre: "Husi",                 pays: "DE", region: "", theme: "Ville", envoyeLe: "2026-09-25", recuLe: "2026-10-02", recto: "images/postcrossing/recues/DE-17112356.jpg", verso: "images/postcrossing/recues/DE-17112356-verso.jpg", message: "Torsten, 61 ans, d'une petite ville de 5 000 habitants. Il adore la musique et les concerts — il est allé voir Lara Fabian à Strasbourg.", aPropos: "" },
  { type: "recue", id: "US-12780351", membre: "AuroraNCSharkTooth",   pays: "US", region: "", theme: "Monument", envoyeLe: "2026-09-01", recuLe: "2026-09-11", recto: "images/postcrossing/recues/US-12780351.jpg", verso: "", message: "", aPropos: "" },

  { type: "recue", id: "NL-a-completer-1", membre: "", pays: "NL", region: "", theme: "", envoyeLe: "", recuLe: "", recto: "", verso: "", message: "", aPropos: "" },  // ← à compléter : numéro, pseudo, dates, photos
  { type: "recue", id: "CA-a-completer-1", membre: "", pays: "CA", region: "", theme: "", envoyeLe: "", recuLe: "", recto: "", verso: "", message: "", aPropos: "" },  // ← à compléter : numéro, pseudo, dates, photos
  { type: "recue", id: "CA-a-completer-2", membre: "", pays: "CA", region: "", theme: "", envoyeLe: "", recuLe: "", recto: "", verso: "", message: "", aPropos: "" },  // ← à compléter : numéro, pseudo, dates, photos

  /* ---------- envoyées ---------- */
  { type: "envoyee", id: "RS-a-completer-1", membre: "", pays: "RS", region: "", theme: "", envoyeLe: "", recuLe: "", recto: "", verso: "", message: "", aPropos: "" },  // ← à compléter : numéro, pseudo, dates, photos
  { type: "envoyee", id: "UA-a-completer-2", membre: "", pays: "UA", region: "", theme: "", envoyeLe: "", recuLe: "", recto: "", verso: "", message: "", aPropos: "" },  // ← à compléter : numéro, pseudo, dates, photos
  { type: "envoyee", id: "FR-1975639", membre: "Romanta",       pays: "RU", region: "", theme: "", envoyeLe: "2026-12-02", recuLe: "2026-12-09", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1977212", membre: "FoxStefani",    pays: "UA", region: "", theme: "", envoyeLe: "2026-12-05", recuLe: "2026-12-07", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1971480", membre: "DixieLou",      pays: "US", region: "", theme: "", envoyeLe: "2026-11-22", recuLe: "2026-12-05", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1972033", membre: "kastanienbaum", pays: "DE", region: "", theme: "", envoyeLe: "2026-11-23", recuLe: "2026-11-30", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1961592", membre: "Mew",           pays: "TW", region: "", theme: "", envoyeLe: "2026-11-03", recuLe: "2026-11-23", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1961593", membre: "Mina3_623",     pays: "JP", region: "", theme: "", envoyeLe: "2026-11-03", recuLe: "2026-11-21", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1961590", membre: "kastehelmi",    pays: "FI", region: "", theme: "", envoyeLe: "2026-11-03", recuLe: "2026-11-18", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1947786", membre: "Worbsi",        pays: "DE", region: "", theme: "", envoyeLe: "2026-10-02", recuLe: "2026-10-27", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1947793", membre: "andtanger",     pays: "HK", region: "", theme: "", envoyeLe: "2026-10-02", recuLe: "2026-10-26", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1938810", membre: "jlynch9923",    pays: "US", region: "", theme: "", envoyeLe: "2026-09-12", recuLe: "2026-09-25", recto: "", verso: "", message: "", aPropos: "" },
  { type: "envoyee", id: "FR-1927220", membre: "Mignontini",    pays: "DE", region: "", theme: "", envoyeLe: "2026-08-13", recuLe: "2026-08-31", recto: "", verso: "", message: "", aPropos: "" }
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
    lien: "" },
  { type: "envoyee", personne: "Vicky", pays: "DE", ville: "Bernburg", date: "2026-12",
    recto: "images/echanges/vicky.jpg", verso: "images/echanges/vicky-verso.jpg",
    description: "Un vol d'oies sauvages au-dessus de l'océan — elle m'avait demandé une carte avec la mer.",
    aPropos: "Je lui ai parlé de nature, de cybersécurité et de peinture. Timbres : fleurs d'Allemagne (sabot-de-Vénus, tulipe, œillet d'Inde, marguerite) et Marseille.",
    lien: "" },
  { type: "envoyee", personne: "Ekaterina", pays: "PT", ville: "Coimbra", date: "2026-12",
    recto: "images/echanges/ekaterina.jpg", verso: "images/echanges/ekaterina-verso.jpg",
    description: "Une vue aérienne de la côte méditerranéenne.",
    aPropos: "Je n'ai jamais été au Portugal ! Je lui ai raconté ma victoire à la tombola de Noël et mes Noëls à Londres. Timbres : coquelicots, rose, œillet d'Inde, anémone pulsatille.",
    lien: "" },
  { type: "envoyee", personne: "Jin", pays: "CN", ville: "Hebei", date: "2026-12",
    recto: "images/echanges/jin.jpg", verso: "images/echanges/jin-verso.jpg",
    description: "Un lac de montagne face au massif du Mont-Blanc.",
    aPropos: "Je lui ai raconté le morceau de guitare appris avec mon copain, et mon amour de la culture et de la cuisine chinoises. Timbres : cœur Givenchy et Année du Cheval.",
    lien: "" },
  { type: "envoyee", personne: "Karin", pays: "SI", ville: "Mengeš", date: "2026-12",
    recto: "images/echanges/karin.jpg", verso: "images/echanges/karin-verso.jpg",
    description: "La Martinique, Cap Chevalier — une île française, comme Cuba où je suis allée enfant.",
    aPropos: "Plein de timbres de sport : Carl Lewis, Marcel Cerdan, Charles Lindbergh, et Marseille.",
    lien: "" },
  { type: "envoyee", personne: "Albina", pays: "UA", ville: "Tcherkassy", date: "2026-12",
    recto: "images/echanges/albina.jpg", verso: "images/echanges/albina-verso.jpg",
    description: "Saint-Gervais-Mont-Blanc sous la neige, un lieu très connu.",
    aPropos: "Des timbres de fromages français (Pont-l'Évêque, Maroilles) et Marseille, là où je vis.",
    lien: "" },
  { type: "envoyee", personne: "Gadis", pays: "MY", ville: "Selangor", date: "2026-12",
    recto: "images/echanges/gadis.jpg", verso: "images/echanges/gadis-verso.jpg",
    description: "Le Mont-Saint-Michel, l'un des monuments les plus célèbres de France.",
    aPropos: "Rencontrée grâce à TikTok ! Timbres d'art roman (Angoulême, Polynésie) et Année du Cheval.",
    lien: "" },
  { type: "envoyee", personne: "Daria", pays: "RU", ville: "Lipetsk", date: "2026-12-17",
    recto: "images/echanges/daria.jpg", verso: "images/echanges/daria-verso.jpg",
    description: "Meyrueis, un village des Cévennes vu du ciel.",
    aPropos: "Elle adore les fleurs, surtout jaunes : rose de Noël d'Autriche, tulipe, pavot de Californie, narcisse… et un bouquet de stickers.",
    lien: "" },
  { type: "envoyee", personne: "Aliaksandra", pays: "BY", ville: "Minsk", date: "2026-12-14",
    recto: "images/echanges/aliaksandra.jpg", verso: "images/echanges/aliaksandra-verso.jpg",
    description: "Le Tréport, son port et ses falaises de craie.",
    aPropos: "Une carte toute fleurie de rose : œillets, mauve, petite centaurée, cœur-de-Marie et une Marianne de Decaris.",
    lien: "" }
]

/* =====================================================================
   TIMBRES  — ta collection
   categorie : "Fleurs", "Animaux", "Paysages", "Noël"… (les timbres sont rangés par catégorie)
   pays : code à 2 lettres · valeur / annee : facultatifs · theme : ce que montre le timbre
   image : photo dans images/timbres/
   ajoute : date où tu l'ajoutes (pour la rubrique « Derniers ajouts » de l'accueil)
   Le numéro (N° 001, 002…) est donné tout seul, dans l'ordre de la liste.
   Ajoute une ligne par timbre :
   { categorie: "Fleurs", pays: "JP", valeur: "84", theme: "Cerisier", ajoute: "2026-12-20", image: "images/timbres/jp-cerisier.webp" },
   ===================================================================== */
const TIMBRES = [
  /* ---------- Fleurs (rangées par valeur faciale) ---------- */
  { categorie: "Fleurs", pays: "DE", valeur: "5", theme: "Crocus (Krokus)", ajoute: "2026-12-26", image: "images/timbres/de-krokus.webp" },
  { categorie: "Fleurs", pays: "BE", valeur: "9 F", annee: 1980, theme: "Floralies gantoises — corbeille de fleurs", ajoute: "2026-12-15", image: "images/timbres/be-floralies-gantoises.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "10",  theme: "Tulipe (Tulpe)",                       ajoute: "2026-12-15", image: "images/timbres/de-tulpe.webp" },
  { categorie: "Fleurs", pays: "JP", valeur: "15", theme: "Chrysanthèmes", ajoute: "2026-12-26", image: "images/timbres/jp-marguerite.webp" },
  { categorie: "Fleurs", pays: "TD", valeur: "15 F", theme: "Liseron d'eau (Ipomea aquatica)", ajoute: "2026-12-26", image: "images/timbres/td-ipomea.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "20",  theme: "Œillet d'Inde (Tagetes)",              ajoute: "2026-12-15", image: "images/timbres/de-tagetes.webp" },
  { categorie: "Fleurs", pays: "FR", valeur: "0,20", theme: "Rose", ajoute: "2026-12-16", image: "images/timbres/fr-rose.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "25",  theme: "Œillet des jardins (Gartennelke)",     ajoute: "2026-12-15", image: "images/timbres/de-gartennelke.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "25", theme: "Mauve (Malve)", ajoute: "2026-12-26", image: "images/timbres/de-malve.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "28", theme: "Petite centaurée (Tausendgüldenkraut)", ajoute: "2026-12-26", image: "images/timbres/de-tausendgueldenkraut.webp" },
  { categorie: "Fleurs", pays: "US", valeur: "29", theme: "Tulipe", ajoute: "2026-12-26", image: "images/timbres/us-tulipe.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "35", theme: "Dahlia (Dahlie)", ajoute: "2026-12-26", image: "images/timbres/de-dahlie.webp" },
  { categorie: "Fleurs", pays: "FR", valeur: "0,37 €", annee: 2008, theme: "Ancolie (Aquilegia)", ajoute: "2026-12-16", image: "images/timbres/fr-ancolie.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "45", theme: "Muguet (Maiglöckchen)", ajoute: "2026-12-16", image: "images/timbres/de-maigloeckchen.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "45", theme: "Marguerite (Margerite)", ajoute: "2026-12-26", image: "images/timbres/de-margerite.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "50", theme: "Aster", ajoute: "2026-12-16", image: "images/timbres/de-aster.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "55", theme: "Rose de jardin (Gartenrose)", ajoute: "2026-12-26", image: "images/timbres/de-gartenrose.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "55", theme: "Coquelicot (Klatschmohn)", ajoute: "2026-12-26", image: "images/timbres/de-klatschmohn.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "58", theme: "Anémone pulsatille (Kuhschelle)", ajoute: "2026-12-26", image: "images/timbres/de-kuhschelle.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "60", theme: "Fritillaire impériale (Kaiserkrone)", ajoute: "2026-12-26", image: "images/timbres/de-kaiserkrone.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "62", theme: "Pivoine (Pfingstrose)", ajoute: "2026-12-26", image: "images/timbres/de-pfingstrose.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "70", theme: "Œillet des chartreux (Kartäusernelke)", ajoute: "2026-12-26", image: "images/timbres/de-kartaeusernelke.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "70", theme: "Cosmos chocolat (Schokoladen-Kosmee)", ajoute: "2026-12-26", image: "images/timbres/de-schokoladen-kosmee.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "75", theme: "Campanule à grandes fleurs (Ballonblume)", ajoute: "2026-12-26", image: "images/timbres/de-ballonblume.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "80", theme: "Primevère en boule (Kugelprimel)", ajoute: "2026-12-26", image: "images/timbres/de-kugelprimel.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "85", theme: "Œillet mignardise (Federnelke)", ajoute: "2026-12-26", image: "images/timbres/de-federnelke.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "90",  theme: "Narcisse (Narzisse)",                  ajoute: "2026-12-15", image: "images/timbres/de-narzisse.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "95", theme: "Tournesol (Sonnenblume)", ajoute: "2026-12-26", image: "images/timbres/de-sonnenblume.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "100", theme: "Cœur-de-Marie (Tränendes Herz)",       ajoute: "2026-12-15", image: "images/timbres/de-traenendes-herz.webp" },
  { categorie: "Fleurs", pays: "AT", valeur: "100", annee: 2007, theme: "Violette (Veilchen)", ajoute: "2026-12-16", image: "images/timbres/at-veilchen.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "145", theme: "Iris (Schwertlilie)",                  ajoute: "2026-12-15", image: "images/timbres/de-schwertlilie.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "200", theme: "Pavot de Californie (Goldmohn)", ajoute: "2026-12-26", image: "images/timbres/de-goldmohn.webp" },
  { categorie: "Fleurs", pays: "NO", valeur: "3,80", annee: 1998, theme: "Pensée sauvage", ajoute: "2026-12-26", image: "images/timbres/no-pensee.webp" },
  { categorie: "Fleurs", pays: "NO", valeur: "4,00", annee: 1999, theme: "Anémone des bois", ajoute: "2026-12-26", image: "images/timbres/no-anemone.webp" },
  { categorie: "Fleurs", pays: "DE", valeur: "410", theme: "Sabot-de-Vénus (Frauenschuh)", ajoute: "2026-12-26", image: "images/timbres/de-frauenschuh.webp" },
  { categorie: "Fleurs", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Marguerite / Attirance", ajoute: "2026-12-16", image: "images/timbres/fr-marguerite.webp" },
  { categorie: "Fleurs", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Coquelicot / Joie", ajoute: "2026-12-16", image: "images/timbres/fr-coquelicot.webp" },
  { categorie: "Fleurs", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Muguet / Bonheur", ajoute: "2026-12-16", image: "images/timbres/fr-muguet.webp" },
  { categorie: "Fleurs", pays: "FR", valeur: "35 g", annee: 2011, theme: "Tulipe (Tulipa sp.)", ajoute: "2026-12-16", image: "images/timbres/fr-tulipe.webp" },
  { categorie: "Fleurs", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Iris / Tendresse", ajoute: "2026-12-26", image: "images/timbres/fr-iris-tendresse.webp" },
  { categorie: "Fleurs", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Violette / Modestie", ajoute: "2026-12-26", image: "images/timbres/fr-violette-modestie.webp" },
  { categorie: "Fleurs", pays: "BE", valeur: "Prior", annee: 2000, theme: "Tulipes", ajoute: "2026-12-26", image: "images/timbres/be-tulipes.webp" },

  /* ---------- Cœurs ---------- */
  { categorie: "Cœurs", pays: "FR", valeur: "0,82 €", theme: "Cœur Cacharel — l'oiseau", ajoute: "2026-12-16", image: "images/timbres/fr-coeur-cacharel-oiseau.webp" },
  { categorie: "Cœurs", pays: "FR", valeur: "0,53 €", theme: "Cœur Cacharel — les pois", ajoute: "2026-12-16", image: "images/timbres/fr-coeur-cacharel-pois.webp" },
  { categorie: "Cœurs", pays: "FR", valeur: "0,46 €", theme: "Cœur en pétales", ajoute: "2026-12-16", image: "images/timbres/fr-coeur-petales.webp" },
  { categorie: "Cœurs", pays: "FR", valeur: "3,00 F · 0,46 €", theme: "Cœur Christian Lacroix", ajoute: "2026-12-16", image: "images/timbres/fr-coeur-lacroix.webp" },
  { categorie: "Cœurs", pays: "FR", valeur: "3,00", theme: "Cœur rose", ajoute: "2026-12-16", image: "images/timbres/fr-coeur-rose.webp" },

  /* ---------- Monuments ---------- */
  { categorie: "Monuments", pays: "DE", valeur: "510", theme: "Holstentor, Lübeck", ajoute: "2026-12-16", image: "images/timbres/de-holstentor.webp" },
  { categorie: "Monuments", pays: "DE", valeur: "450", theme: "Neues Tor, Neubrandenburg", ajoute: "2026-12-16", image: "images/timbres/de-neues-tor.webp" },
  { categorie: "Monuments", pays: "DE", valeur: "110 · 0,56 €", theme: "Steinerne Brücke, Ratisbonne", ajoute: "2026-12-16", image: "images/timbres/de-steinerne-bruecke.webp" },
  { categorie: "Monuments", pays: "DE", valeur: "400", theme: "Opéra Semper, Dresde", ajoute: "2026-12-16", image: "images/timbres/de-staatsoper-dresden.webp" },
  { categorie: "Monuments", pays: "DE", valeur: "300", theme: "Château de Hambach", ajoute: "2026-12-16", image: "images/timbres/de-hambacher-schloss.webp" },
  { categorie: "Monuments", pays: "FR", valeur: "0,53 €", annee: 2005, theme: "Philharmonie de Berlin", ajoute: "2026-12-16", image: "images/timbres/fr-philharmonie.webp" },
  { categorie: "Monuments", pays: "FR", valeur: "0,53 €", annee: 2005, theme: "Église du Souvenir, Berlin", ajoute: "2026-12-16", image: "images/timbres/fr-eglise-souvenir.webp" },

  /* ---------- Marianne ---------- */
  { categorie: "Marianne", pays: "FR", valeur: "0,25", theme: "Marianne à la nef", ajoute: "2026-12-16", image: "images/timbres/fr-marianne-nef.webp" },
  { categorie: "Marianne", pays: "FR", valeur: "0,25", theme: "Marianne de Decaris", ajoute: "2026-12-16", image: "images/timbres/fr-marianne-decaris.webp" },

  /* ---------- Sport ---------- */
  { categorie: "Sport", pays: "FR", valeur: "3,00 F · 0,46 €", annee: 2000, theme: "Marcel Cerdan, 1948", ajoute: "2026-12-16", image: "images/timbres/fr-marcel-cerdan.webp" },
  { categorie: "Sport", pays: "FR", valeur: "3,00 F · 0,46 €", annee: 2000, theme: "Carl Lewis, 1984", ajoute: "2026-12-16", image: "images/timbres/fr-carl-lewis.webp" },

  /* ---------- Patrimoine ---------- */
  { categorie: "Patrimoine", pays: "FR", valeur: "0,56 €", annee: 2009, theme: "Poupée en porcelaine", ajoute: "2026-12-16", image: "images/timbres/fr-poupee-porcelaine.webp" },

  /* ---------- Ajoutés le 28/12/2026 ---------- */
  { categorie: "Patrimoine", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Giotto — saint François d'Assise", ajoute: "2026-12-28", image: "images/timbres/fr-giotto.webp" },
  { categorie: "Tissus du monde", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Tissu de Chine (XIXᵉ s., musée Guimet)", ajoute: "2026-12-28", image: "images/timbres/fr-tissus-chine.webp" },
  { categorie: "Tissus du monde", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Tissu de Côte d'Ivoire (musée du quai Branly)", ajoute: "2026-12-28", image: "images/timbres/fr-tissus-cote-d-ivoire.webp" },
  { categorie: "Tissus du monde", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Tissu d'Égypte (musée des Beaux-Arts)", ajoute: "2026-12-28", image: "images/timbres/fr-tissus-egypte.webp" },
  { categorie: "Tissus du monde", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Toile de Jouy, France (1780)", ajoute: "2026-12-28", image: "images/timbres/fr-tissus-france.webp" },
  { categorie: "Tissus du monde", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Tissu d'Iran (musée du Louvre)", ajoute: "2026-12-28", image: "images/timbres/fr-tissus-iran.webp" },
  { categorie: "Tissus du monde", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Tissu du Japon (XIXᵉ s., musée des Tissus de Lyon)", ajoute: "2026-12-28", image: "images/timbres/fr-tissus-japon.webp" },
  { categorie: "Tissus du monde", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Tissu du Maroc (musée du quai Branly)", ajoute: "2026-12-28", image: "images/timbres/fr-tissus-maroc.webp" },
  { categorie: "Tissus du monde", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Tapa de Polynésie (XIXᵉ s., musée du quai Branly)", ajoute: "2026-12-28", image: "images/timbres/fr-tissus-polynesie.webp" },
  { categorie: "Art roman", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Angoulême (16)", ajoute: "2026-12-28", image: "images/timbres/fr-art-roman-angouleme.webp" },
  { categorie: "Art roman", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Serrabone, Boule-d'Amont (66)", ajoute: "2026-12-28", image: "images/timbres/fr-art-roman-boule-d-amont.webp" },
  { categorie: "Art roman", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Cîteaux, l'abbaye (21)", ajoute: "2026-12-28", image: "images/timbres/fr-art-roman-citeaux.webp" },
  { categorie: "Art roman", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Clermont-Ferrand (63)", ajoute: "2026-12-28", image: "images/timbres/fr-art-roman-clermont-ferrand.webp" },
  { categorie: "Art roman", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Cluny (71)", ajoute: "2026-12-28", image: "images/timbres/fr-art-roman-cluny.webp" },
  { categorie: "Art roman", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Conques (12)", ajoute: "2026-12-28", image: "images/timbres/fr-art-roman-conques.webp" },
  { categorie: "Art roman", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "L'Île-Bouchard (37)", ajoute: "2026-12-28", image: "images/timbres/fr-art-roman-l-ile-bouchard.webp" },
  { categorie: "Art roman", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Léoncel (26)", ajoute: "2026-12-28", image: "images/timbres/fr-art-roman-leoncel.webp" },
  { categorie: "Art roman", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Nohant-Vic (36)", ajoute: "2026-12-28", image: "images/timbres/fr-art-roman-nohant-vic.webp" },
  { categorie: "Art roman", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Saint-Jacques-des-Guérets (41)", ajoute: "2026-12-28", image: "images/timbres/fr-art-roman-saint-jacques-des-guerets.webp" },
  { categorie: "Art roman", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Saint-Sever (40)", ajoute: "2026-12-28", image: "images/timbres/fr-art-roman-saint-sever.webp" },
  { categorie: "Art roman", pays: "FR", valeur: "Lettre prioritaire 20 g", theme: "Tournus (71)", ajoute: "2026-12-28", image: "images/timbres/fr-art-roman-tournus.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "L'abolition de l'esclavage", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-abolition-de-l-esclavage.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La bénédiction de la mer", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-benediction-de-la-mer.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La braderie", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-braderie.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La fête des brodeuses", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-brodeuses.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La fête des chalands fleuris", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-chalands-fleuris.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "Les chants corses", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-chants-corses.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La fête de l'estive", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-estive.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La fête des Lumières", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-fete-des-lumieres.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La fête du citron", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-fete-du-citron.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La fête du hareng", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-fete-du-hareng.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "Les fêtes johanniques", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-fetes-johanniques.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "Le feu d'artifice du 14 juillet", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-feu-d-artifices-14-juillet.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La foire aux potirons", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-foire-aux-potirons.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La force basque", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-force-basque.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La frairie des petits ventres", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-frairie-des-petits-ventres.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "Le mariage de l'ami Fritz", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-mariage-de-l-ami-fritz.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "Les médiévales", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-medievales.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "Les nuits romanes", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-nuits-romanes.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La Saint-Nicolas", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-saint-nicolas.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La Saint-Vincent tournante", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-saint-vincent-tournante.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La sardane", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-sardane.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "Les soufflaculs", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-soufflaculs.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "Le théâtre des Cabotans", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-theatre-des-cabotans.webp" },
  { categorie: "Fêtes et traditions", pays: "FR", valeur: "Lettre prioritaire 20 g", annee: 2011, theme: "La fête de la transhumance", ajoute: "2026-12-28", image: "images/timbres/fr-fetes-transhumance.webp" }
]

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
