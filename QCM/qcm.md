- Q1. Dans React Navigation v6, quelle est la différence fondamentale entre navigation.navigate() et navigation.push() ?
    - B) navigate ne fait rien si l'écran est déjà dans le stack, push ajoute toujours une nouvelle entrée

- Q2. Comment partager un état global entre plusieurs navigateurs imbriqués (tabs + stack) sans prop drilling ?
    - B) Utiliser un state manager global (Redux, Zustand, Context) accessible depuis n'importe quel écran
    - 
- Q3. Quelle est la bonne façon de persister l'état de navigation dans React Navigation v6 ?
    - D) Les props onStateChange + initialState du NavigationContainer combinées avec un storage

- Q4. Quel est le rôle principal d’un reducer dans Redux?
    - C) Retourner un nouveau state en fonction d’une action reçue

- Q5. Dans Redux Toolkit, à quoi sert createAsyncThunk et comment gérer ses états dans un slice ? 
    - B) C'est un action creator asynchrone ; ses états se gèrent avec extraReducers via builder.addCase()

- Q6. Dans le flux de données Redux, quel est l’ordre correct des étapes ? 
    - C) UI → Dispatch → Middleware → Reducer → Store → UI

- Q7. (Deux bonnes réponses) Quels sont les risques de sur-utilisation du Context API comme state manager global ?
    - A) Re-renders excessifs sur tous les consommateurs du context à chaque mise à jour
    - C) Problèmes de performance sur les listes longues si le context change fréquemment 

- Q8. Quelle est la différence entre useEffect + fetch et React Query pour la gestion des appels API ?
    - B) React Query gère automatiquement le cache, le refetch en arrière-plan, les états loading/error, la 
        deduplication et le garbage collection 

- Q9. Comment gérer proprement l'annulation d'une requête fetch lorsqu'un composant est démonté ?
    - B) Utiliser AbortController et passer le signal au fetch, puis appeler abort() dans le cleanup de useEffect 

- Q10. Dans une architecture offline-first, quelle stratégie est recommandée pour synchroniser les mutations locales 
    avec le serveur ? 
    - B) Utiliser une queue de mutations persistée (ex: Redux Persist + middleware de sync), puis rejouer les 
    actions à la reconnexion

- Q11. Quelle est la différence entre StyleSheet.create() et un objet de styles inline ?
    - B) StyleSheet.create() valide les styles au build time et envoie les IDs au thread natif, réduisant les 
        communications bridge 

- Q12. Pour gérer les différences de safe area (notch, dynamic island, barre Android), quelle approche utilisez-vous ? 
    - B) Utiliser react-native-safe-area-context avec SafeAreaView ou useSafeAreaInsets()

- Q13. Deux différences majeures entre FlatList et SectionList — dans quel cas privilégier l'une ou l'autre ?
    - B) FlatList est pour les listes plates homogènes ; SectionList ajoute la notion de sections avec 
        headers — à utiliser uniquement si les données sont groupées    

- Q14. Que fait React.memo() et dans quels cas son usage est-il contre-productif ?
    - A) Mémoïse le composant ; contre-productif si les props changent à chaque render (objets/fonctions inline)

- Q15. Quelle est la différence entre useCallback et useMemo ?
    - B) useCallback mémoïse une fonction ; useMemo mémoïse le résultat d'un calcul — useCallback(fn, 
        deps) équivaut à useMemo(() => fn, deps) 

- Q16. Qu'est-ce que le "JS thread" vs le "UI thread" et pourquoi est-ce critique pour les animations ? 
    - A) Deux processus distincts ; le JS thread gère la logique, l'UI thread le rendu — les animations JS-side 
        peuvent dropper des frames si le bridge est saturé

- Q17. Comment mocker un module natif (ex: react-native-camera) dans Jest ?
    - A) Créer un fichier __mocks__/react-native-camera.js ou utiliser jest.mock('react-native
        camera')

- Q18. Bonne pratique pour tester un composant avec appel API asynchrone dans React Testing Library ?
    - B) Utiliser waitFor() ou findBy* qui attendent la mise à jour de l'UI de manière asynchrone

- Q19. Qu'est-ce que Hermes et quel impact a-t-il sur les performances ? 
    - A) Moteur JavaScript optimisé pour React Native : réduit le TTI, la consommation mémoire, active le 
        bytecode précompilé 

- Q20. Différence entre l'architecture "Paper" (legacy) et la "New Architecture" (Fabric + TurboModules) ?
    - A) La New Architecture supprime le bridge asynchrone au profit d'une communication synchrone JSI, 
        réduisant la latence et permettant le rendu concurrent 