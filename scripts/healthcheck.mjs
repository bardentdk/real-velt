const required = [
  "APP_URL",
  "APP_NAME",
  "APP_TIMEZONE",
  "DATABASE_URL",
  "AUTH_SECRET",
  "STORAGE_DRIVER",
  "PDF_BASE_URL",
  "CRON_SECRET",
  "ENCRYPTION_KEY",
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_ANALYTICS_ENABLED"
];

const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.log(`Variables manquantes: ${missing.join(", ")}`);
  process.exitCode = 1;
} else {
  console.log("Configuration minimale présente.");
}
