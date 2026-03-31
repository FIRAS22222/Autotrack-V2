
const { Client } = require('pg');

const config = {
  host: 'localhost',
  port: 5432,
  user: 'autotrack',
  password: 'autotrack123',  
  database: 'autotrack_db',
  ssl: false,
};

console.log('Tentative de connexion...');
const client = new Client(config);

client.connect()
  .then(() => {
    console.log('✅ Connexion réussie !');
    return client.query('SELECT NOW()');
  })
  .then(res => {
    console.log('Heure du serveur:', res.rows[0]);
    return client.query('SELECT * FROM vehicles');
  })
  .then(res => {
    console.log('Véhicules trouvés:', res.rows.length);
    console.log('Premier véhicule:', res.rows[0]);
    client.end();
  })
  .catch(err => {
    console.error('❌ Erreur:', err.message);
    client.end();
  });