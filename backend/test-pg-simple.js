const { Client } = require('pg');

const client = new Client({
  host: '127.0.0.1',  // Changé de localhost à 127.0.0.1
  port: 5432,
  user: 'autotrack_user',
  password: 'autotrack_pass',
  database: 'autotrack_db',
});

client.connect()
  .then(() => {
    console.log('✅ Connexion réussie !');
    return client.query('SELECT version()');
  })
  .then(res => {
    console.log('Version PostgreSQL:', res.rows[0].version);
    client.end();
  })
  .catch(err => {
    console.error('❌ Erreur:', err.message);
    client.end();
  });