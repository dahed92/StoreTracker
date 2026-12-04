# StoreTracker

Mini application Expo qui liste des magasins, affiche leur fiche (carte, horaires) et mémorise les favoris sur l'appareil.

L'application vit dans `src/`. Les dossiers `Exercice_*` sont des exercices séparés : ils ne font pas partie du parcours utilisateur.

## Installation

Prérequis : Node.js 22+, npm, et l'application Expo Go sur un téléphone, ou un simulateur iOS / émulateur Android.

```bash
npm install
cp .env.example .env
npm start
```

Ensuite :

- scanner le QR code avec Expo Go, ou
- appuyer sur `i` (simulateur iOS) ou `a` (émulateur Android) dans le terminal.

```bash
npm run ios
npm run android
npm run web
npm test
```

Le web est une application cliente (`output: "single"`), sans rendu serveur : les favoris et les dimensions d'écran n'existent pas au moment du HTML. La carte native (`MapView`) n'existe pas dans le navigateur : l'écran de détail y montre les coordonnées et le bouton d'itinéraire.

## Variables d'environnement

Copier `.env.example` vers `.env`. Toutes les variables sont optionnelles.

| Variable                          | Où elle est lue                 | Rôle                                                                                                                                                                                       |
| --------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `EXPO_PUBLIC_STORES_PAGE_SIZE`    | bundle JS                       | Nombre de magasins par page. Défaut : `12`.                                                                                                                                                |
| `EXPO_PUBLIC_STORES_API_DELAY_MS` | bundle JS                       | Délai du catalogue local, en ms. Défaut : `350`. Ignoré si une API distante est configurée.                                                                                                |
| `EXPO_PUBLIC_STORES_API_URL`      | bundle JS                       | Si vide, l'app utilise le catalogue local (60 magasins). Sinon, `GET {url}?q=&page=&pageSize=` renvoie `{ items, page, pageSize, total, hasMore }` et `GET {url}/{id}` renvoie un magasin. |
| `GOOGLE_MAPS_API_KEY`             | `app.config.ts`, au build natif | Clé Google Maps pour un binaire hors Expo Go. Ne pas la préfixer par `EXPO_PUBLIC_` : elle ne doit pas être embarquée dans le JavaScript.                                                  |

`.env` est ignoré par git. `.env.example` documente les clés sans secret.

Dans Expo Go, Apple Maps (iOS) et la clé fournie par Expo (Android) affichent déjà `MapView`. La clé Google n'est nécessaire que pour publier un binaire qui utilise Google Maps.

## Parcours

- **Magasins** : recherche par nom (insensible aux accents, après 300 ms), défilement infini, tirage pour actualiser.
- **Fiche** : carte centrée sur le magasin, adresse, téléphone, horaires, état ouvert / fermé, favori, itinéraire.
- **Favoris** : liste persistée dans AsyncStorage, badge sur l'onglet. Un favori ajouté reste disponible hors ligne.
- **Navigation** : onglets Magasins / Favoris, et une pile qui pousse la fiche par-dessus. Lien profond : `storetracker://store/store-001`.

## Structure

```text
src/app                routes Expo Router
src/components         cartes, liste, favori, horaires, états vide / erreur / chargement
src/features/stores    catalogue, API, hooks de liste et de fiche
src/features/favorites contexte + AsyncStorage
src/theme              couleurs et mesures partagées
```

## Choix techniques

**Expo Router.** Les onglets `(tabs)` et l'écran `store/[id]` décrivent la navigation demandée (onglets + pile) avec des URLs, sans navigateur monté à la main. Le détail n'est pas un troisième onglet : il s'ouvre au-dessus, et le retour ramène à la liste ou aux favoris.

**Catalogue local derrière la même interface qu'une API.** `fetchStores` et `fetchStore` filtrent puis paginent. Brancher `EXPO_PUBLIC_STORES_API_URL` ne change pas les écrans. Le catalogue compte 60 fiches, donc le minimum de 50 est couvert sans réseau. Les réponses distantes et le JSON des favoris passent par des gardes de type avant d'entrer dans l'état.

**FlatList.** Hauteur de ligne fixe (`getItemLayout`), `keyExtractor` stable, carte mémoïsée, `windowSize` / `initialNumToRender` / `maxToRenderPerBatch` limités. Le champ de recherche est hors de la liste pour ne pas perdre le focus à chaque page. Le filtre repart de la page 1 : le défilement infini charge la suite du résultat filtré, pas une liste déjà entièrement en mémoire.

**AsyncStorage plutôt que MMKV.** AsyncStorage est inclus dans Expo Go. MMKV demanderait un development build pour un simple tableau de favoris. L'écriture est versionnée : un toggle plus récent n'est pas écrasé par une écriture plus lente encore en cours.

**react-native-maps.** Le composant s'appelle `MapView`, il est disponible dans Expo Go, et il utilise Apple Maps ou Google Maps selon la plateforme. `expo-maps` n'expose pas `MapView` et ne couvre pas le web non plus.

**États visibles.** Chargement initial, chargement de la page suivante, erreur avec réessai, liste vide, et erreur de lecture ou d'écriture des favoris ont chacun un écran ou un bandeau. Les cibles font au moins 44 pt, les boutons ont un rôle et un libellé, et le nombre de résultats est annoncé (`accessibilityLiveRegion`).

## Tests

```bash
npm test
```

Jest et React Native Testing Library couvrent la carte magasin, le bouton favori, les horaires, l'état d'erreur, ainsi que le filtre et la pagination du catalogue.
