# Performance

## Budgets initiaux

- JavaScript initial public : viser moins de 170 kB compressés par route stratégique.
- Images hero : moins de 250 kB après optimisation, dimensions déclarées.
- Police : Sora via `next/font`, sous-ensembles limités.
- LCP : viser moins de 2,5 s sur connexion mobile correcte.
- CLS : viser moins de 0,1.
- INP : viser moins de 200 ms.
- Temps serveur : viser moins de 500 ms pour les pages publiques cacheables.
- Requêtes initiales : viser moins de 35 hors images critiques.

## Règles

- Server Components par défaut.
- Limiter GSAP aux pages concernées.
- Limiter Framer Motion aux composants interactifs.
- Pas d'animation permanente inutile.
- Lazy loading pour médias non critiques.
- Pagination et index SQL pour les vues administratives.
- Mesurer avant d'optimiser lourdement.
