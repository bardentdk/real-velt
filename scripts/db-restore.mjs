if (!process.env.DATABASE_URL) {
  console.log("DATABASE_URL est requis pour préparer une restauration.");
  process.exit(1);
}

console.log("Restauration PostgreSQL à brancher sur l'environnement cible.");
console.log("Aucun secret n'est affiché par ce script.");
