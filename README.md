# Pontgyűjtő

Kétszemélyes pontgyűjtő és beváltó app – a Mikulás és a Grincs.

- Az app egyetlen statikus oldal (`index.html`), GitHub Pages-en fut.
- A pontok, a szabályok és az előzmények a Firebase Firestore-ban vannak (ingyenes Spark csomag).
- Az adatokhoz csak a közös kód ismeretével lehet hozzáférni: az app a kódból egy azonosítót képez,
  és csak az ahhoz tartozó adatokat olvassa és írja.
- `seed.js`: a kezdő szabálylista, ami egy új, üres pontgyűjtő első indításakor töltődik be.
