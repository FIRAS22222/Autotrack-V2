require('dotenv').config();
const { Client } = require('pg');

console.log('Tentative de connexion avec:');
console.log('Host:', process.env.DB_HOST || 'localhost');
console.log('Port:', process.env.DB_PORT || 5432);
console.log('User:', process.env.DB_USERNAME || 'autotrack_user');
console.log('Database:', process.env.DB_DATABASE || 'autotrack_db');

const client = new Client({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USERNAME || 'autotrack_user',
  password: process.env.DB_PASSWORD || 'autotrack_pass',
  database: process.env.DB_DATABASE || 'autotrack_db',
});

client.connect()
  .then(() => {
    console.log('✅ Connexion réussie à PostgreSQL depuis Node.js !');
    return client.query('SELECT NOW()');
  })
  .then(res => {
    console.log('Heure du serveur:', res.rows[0]);
    return client.query('SELECT * FROM vehicles');
  })
  .then(res => {
    console.log('Véhicules:', res.rows);
    client.end();
  })
  .catch(err => {
    console.error('❌ Erreur de connexion:', err.message);
    console.error('Détails:', err);
    client.end();
  });