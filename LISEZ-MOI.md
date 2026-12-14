# ✿ Mon portfolio de la créativité

Postcrossing · timbres · scrapbooking · aquarelles

---

## 📁 Comment c'est rangé

**Les pages du site** (chacune a son adresse, comme un vrai site) :

```
index.html                  ← Accueil
postcrossing.html           ← Postcrossing (présentation + carte du monde)
postcrossing-recues.html    ←   └ Cartes reçues
postcrossing-envoyees.html  ←   └ Cartes envoyées
echange-direct.html         ← Échange direct (présentation)
echange-recues.html         ←   └ Cartes reçues (avec la fiche de chaque personne)
echange-envoyees.html       ←   └ Cartes envoyées
timbres.html                ← Timbres (ta collection)
aquarelles.html             ← Aquarelles
scrapbooking.html           ← Scrapbooking
contact.html                ← Contact
```

**Les autres fichiers :**

```
js/data.js          ← ⭐ TES CONTENUS : c'est ici que tu ajoutes tout
js/main.js          ← le menu + le code qui fait marcher le site
css/style.css       ← les couleurs et le style
lib/                ← la carte du monde (ne pas toucher)
images/             ← tes photos (un dossier par rubrique)
```

👉 Le menu du haut est le même sur toutes les pages. Pour le changer (ordre, noms…),
c'est tout en haut de `js/main.js`, dans `MENU`.

---

## 🚀 Mettre le site en ligne sur GitHub (gratuit)

1. Crée un compte sur **github.com** (si tu n'en as pas).
2. Clique sur **+** en haut à droite, puis sur **New repository**.
   - Nom : `ton-pseudo.github.io` (remplace par TON pseudo GitHub) → ton site sera à l'adresse `https://ton-pseudo.github.io`
   - Coche **Public**, puis clique sur **Create repository**.
3. Sur la page du dépôt, clique sur **uploading an existing file**.
4. Glisse **tout le contenu** du dossier (index.html, css, js, lib, images…), pas le dossier lui-même.
5. Clique sur **Commit changes**.
6. Va dans **Settings**, puis **Pages**. Dans *Branch*, choisis `main` et `/ (root)`, puis **Save**.
7. Attends 1 à 2 minutes et ton site est en ligne 🎉

---

## 📸 Ajouter une carte Postcrossing

1. Mets la photo dans `images/postcrossing/recues/` (par exemple `DE-17386440.jpg`), et le dos si tu veux (`DE-17386440-verso.jpg`).
2. Dans `js/data.js`, partie `CARTES`, ajoute une ligne (ou complète une ligne existante) :

```js
{ type: "recue", id: "DE-17386440", membre: "Griseknoen", pays: "DE",
  envoyeLe: "2026-12-07", recuLe: "2026-12-11",
  recto: "images/postcrossing/recues/DE-17386440.jpg",
  verso: "images/postcrossing/recues/DE-17386440-verso.jpg",
  message: "Ce qu'elle m'a écrit…", aPropos: "Elle habite près de Hambourg et adore les chats." },
```

- Pour une carte envoyée : `type: "envoyee"`, et `membre` / `pays` sont ceux du destinataire.
- Le nombre de jours de voyage se calcule tout seul, et le lien vers le profil Postcrossing de la personne aussi.
- Les pays se colorent tout seuls sur la carte du monde : terracotta = reçu, bleu = envoyé, prune = les deux.

## 💌 Ajouter un échange direct

Dans `js/data.js`, partie `ECHANGES` (remplace les 2 exemples) :

```js
{ type: "recue", personne: "Giulia", pays: "IT", ville: "Florence", date: "2026-11-15",
  recto: "images/echanges/giulia.jpg", verso: "",
  description: "La carte en quelques mots",
  aPropos: "Qui est cette personne, comment vous vous êtes rencontrées…",
  lien: "https://instagram.com/son_compte" },
```

Quand on clique sur la carte, une fiche s'ouvre avec toutes ces infos sur la personne.

## 🏷 Ajouter un timbre

Mets la photo dans `images/timbres/`, puis dans `js/data.js`, partie `TIMBRES`, ajoute une ligne :

```js
{ pays: "JP", annee: 2024, theme: "Fleurs de cerisier", image: "images/timbres/japon-fleurs.jpg" },
```

Le compteur, le filtre par pays et la page se mettent à jour tout seuls.

## 🎨 Ajouter une aquarelle

```js
{ titre: "Champ de lavande", date: "2026-11", image: "images/aquarelles/lavande.jpg", description: "Mouillé sur mouillé" },
```

## ✂️ Ajouter une page de scrapbooking

```js
{ titre: "Journal d'automne", image: "images/scrapbooking/automne.jpg", description: "Feuilles séchées" },
```

## ✏️ Changer ton prénom, tes liens, etc.

Tout en haut de `js/data.js`, dans `CONFIG` : prénom, pseudo Postcrossing, email, Instagram.

## 🌈 Changer les couleurs

Tout en haut de `css/style.css`, change les codes couleur (`--rose`, `--sage`, `--blue`, `--ochre`, `--plum`…).

---

### 💡 Petites astuces

- **Les codes pays** sont de 2 lettres : FR, DE, JP, US, CN, RU, FI, NL, BR, TW, CA, AU…
  Liste complète : https://fr.wikipedia.org/wiki/ISO_3166-1_alpha-2
- **Les noms de photos** : pas d'espaces ni d'accents (`ma-carte.jpg` plutôt que `Ma carte é.jpg`). Attention aux majuscules : `.JPG` et `.jpg` ne sont pas pareils pour GitHub.
- **Photos trop lourdes ?** Réduis-les avant de les mettre (par exemple sur squoosh.app) pour que le site reste rapide.
- **Une virgule oubliée** entre deux `{ }` et la section ne s'affiche plus : c'est la première chose à vérifier si quelque chose disparaît.
- **Pour modifier un fichier sur GitHub** : clique sur le fichier, puis sur le crayon ✏️, puis sur **Commit changes**.
- **Les exemples** dans data.js (Japon, Allemagne…) sont là pour la démo : remplace-les par tes vraies cartes !
