Phoenix Voyage — Angular multi-app scaffold

Ce scaffold crée un workspace Angular avec 4 applications distinctes (non-SPA) : `accueil`, `vols`, `hotels`, `activities`.

Instructions rapides :

1) Installer Angular CLI globalement (si nécessaire):

```powershell
npm install -g @angular/cli
```

2) Installer dépendances :

```powershell
npm install
```

3) Builder une application (ex. `accueil`) :

```powershell
npx ng build --project=accueil
```

4) Servir le dossier de sortie `dist/accueil` avec un serveur statique (ex. `npx http-server dist/accueil`).

Notes :
- Les apps sont conçues pour être déployées comme pages distinctes (non-SPA). Chaque app possède son propre `index.html` et bundle.
- Si vous préférez une seule application Angular (SPA) avec routing client, dites-le et je la génèrerai à la place.