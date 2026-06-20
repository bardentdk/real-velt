# Setup

## Prérequis

- Node.js LTS compatible, actuellement Node 24+.
- Corepack activé.
- Docker pour PostgreSQL local.

## Installation

```bash
corepack enable
corepack pnpm install
```

Créer un fichier `.env` local depuis `.env.example`, puis adapter les secrets.

Le store pnpm est local au dépôt via `.npmrc` pour éviter les problèmes de permission du cache utilisateur Windows.

## Développement

```bash
docker compose up -d postgres
pnpm prisma:validate
pnpm dev
```

## Vérifications

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Variables d'environnement

- `NODE_ENV` : environnement Node.
- `APP_URL` : URL serveur de l'application.
- `APP_NAME` : nom affiché.
- `APP_TIMEZONE` : fuseau applicatif, `Indian/Reunion` par défaut.
- `DATABASE_URL` : connexion PostgreSQL.
- `AUTH_SECRET` : secret d'authentification serveur.
- `AUTH_TRUST_HOST` : confiance dans l'hôte pour l'auth.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD` : transport SMTP.
- `SMTP_FROM`, `SMTP_REPLY_TO` : expéditeur et adresse de réponse.
- `STORAGE_DRIVER` : `local` ou `s3`.
- `STORAGE_LOCAL_PATH` : chemin du stockage local.
- `S3_ENDPOINT`, `S3_REGION`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_FORCE_PATH_STYLE` : stockage compatible S3.
- `PDF_BASE_URL` : base URL utilisée par Puppeteer.
- `PDF_BROWSER_EXECUTABLE_PATH` : navigateur à utiliser si l'environnement ne peut pas télécharger Chromium.
- `CRON_SECRET` : protection des tâches planifiées.
- `ENCRYPTION_KEY` : clé de chiffrement applicatif.
- `CMS_PREVIEW_SECRET` : secret serveur pour activer les previews CMS.
- `NEXT_PUBLIC_SITE_URL` : URL publique exposable côté client.
- `NEXT_PUBLIC_ANALYTICS_ENABLED` : activation publique des statistiques first-party.

## Sauvegarde et restauration

- `pnpm db:backup` prépare le contrôle des variables nécessaires.
- `pnpm db:restore` prépare le contrôle des variables nécessaires.
- Les commandes réelles de dump/restauration seront branchées quand l'environnement cible sera connu.

## Déploiement

Le Dockerfile cible un build Next.js standalone. Les routes PDF devront tourner dans un runtime Node avec les dépendances système nécessaires au navigateur Puppeteer.
