1) Il n'y a aps de keyExtractor donc ça entraine des render innutile car react se base sur l'index
2) products.filter filtre 10 000 produits a chaque render et crée systematiquement un nouvel array ce qui contraint la fletlist a tout reverifier, on devrait utiliser useMemo.
3) il n'y a pas de systeme de debounce donc le filtre est appliqué à chaque caractere tapé et donc render toute la liste
4) Il n'y a pas de getItemLayout, chaque item est donc mesuré et rend le scroll peu performant
5) Pas de initialNumberToRender, windowSize ou maxToRenderPerBatch ce qui rend le scroll peu performant encore une fois
6) renderItem en iline et non memoisé donc chaque chaque render cree une nouvelle fonction et chaque line se rerender meme si les props n'ont pas changé donc il faut utiliser react.memo sur le composant.