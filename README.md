# ADTP Fiches

POC PWA de fiches personnages et de compétences, réalisé pro bono par Antoine Terrade pour Étienne et ADTP.

La connexion passe par Firebase Auth (projet `manutio`). Les fiches et les compétences sont dans Firestore, collections `personnages` et `competences`. Les règles du fichier `firestore.rules` n'autorisent que les comptes connectés.

## Comptes

Les utilisateurs saisissent leur adresse e-mail et leur mot de passe. Les comptes et leurs mots de passe sont gérés dans Firebase Authentication. Le dépôt ne contient aucun mot de passe ni accès rapide prérempli.

Les profils autorisés et les rôles d'interface sont définis dans `src/lib/accounts.ts`. Les autorisations sur les données doivent être appliquées côté Firebase par les règles Firestore.

## Lancer en local

Utiliser Node.js 24.12 ou une version ultérieure compatible.

```bash
npm ci
cp .env.example .env.local
# Renseigner la configuration Web du projet depuis la console Firebase.
npm run dev
```

Ouvrir http://localhost:3000. Le fichier `.env.local` est ignoré par Git.

## GitHub Pages

Chaque push sur `main` publie le site via GitHub Actions. L’export est statique (`output: "export"`).

Dans Settings → Secrets and variables → Actions, configurer les secrets de dépôt suivants avec la configuration Web du projet Firebase :

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

Le workflow transmet ces valeurs à la compilation. Les variables `NEXT_PUBLIC_*` sont intégrées au JavaScript public : le stockage dans GitHub Secrets ne les rend pas secrètes dans le navigateur. La configuration Web Firebase identifie le projet ; l'accès aux données dépend de Firebase Authentication et des règles Firestore. Aucun mot de passe utilisateur ni clé privée de compte de service ne doit être transmis au build.

Le site est accessible sur https://tonylapoche.github.io/Etienne/.

## Identifiants précédemment exposés

Les anciens mots de passe doivent être remplacés dans Firebase Authentication et les sessions existantes révoquées. Remplacer aussi ces mots de passe sur tout autre service où ils ont été réutilisés. Leur suppression du code ne les invalide pas et ne les efface pas des anciens commits.
