export const projectConfig = {
  name: "Velt",
  tagline: "When Digital Takes Form",
  phase: "Phase 0",
  locale: "fr-FR",
  defaultTimezone: "Indian/Reunion",
  repository: "velt-2k26"
} as const;

export const requiredServerEnv = [
  "APP_URL",
  "APP_NAME",
  "APP_TIMEZONE",
  "DATABASE_URL",
  "AUTH_SECRET",
  "STORAGE_DRIVER",
  "PDF_BASE_URL",
  "CRON_SECRET",
  "ENCRYPTION_KEY"
] as const;

export const requiredPublicEnv = [
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_ANALYTICS_ENABLED"
] as const;
