const { Client } = require('pg');

// Test avec différentes configurations
const configs = [
  {
    name: 'localhost standard',
    config: {
      host: 'localhost',
      port: 5432,
      user: 'autotrack',
      password: 'autotrack123',
      database: 'autotrack_db',
    }
  },
  {
    name: '127.0.0.1 standard',
    config: {
      host: '127.0.0.1',
      port: 5432,
      user: 'autotrack',
      password: 'autotrack123',
      database: 'autotrack_db',
    }
  },
  {
    name: 'localhost avec ssl false',
    config: {
      host: 'localhost',
      port: 5432,
      user: 'autotrack',
      password: 'autotrack123',
      database: 'autotrack_db',
      ssl: false,
    }
  },
  {
    name: '127.0.0.1 avec ssl false',
    config: {
      host: '127.0.0.1',
      port: 5432,
      user: 'autotrack',
      password: 'autotrack123',
      database: 'autotrack_db',
      ssl: false,
    }
  },
  {
    name: 'localhost avec keepAlive',
    config: {
      host: 'localhost',
      port: 5432,
      user: 'autotrack',
      password: 'autotrack123',
      database: 'autotrack_db',
      keepAlive: true,
      connectionTimeoutMillis: 10000,
    }
  }
];

async function testConnection(configItem) {
  console.log(`\n📡 Test: ${configItem.name}`);
  console.log(`   Configuration: ${JSON.stringify(configItem.config)}`);
  
  const client = new Client(configItem.config);
  
  try {
    await client.connect();
    console.log(`   ✅ CONNEXION RÉUSSIE !`);
    const res = await client.query('SELECT COUNT(*) FROM vehicles');
    console.log(`   📊 Nombre de véhicules: ${res.rows[0].count}`);
    await client.end();
    return true;
  } catch (err) {
    console.log(`   ❌ Échec: ${err.message}`);
    if (err.code) console.log(`   Code: ${err.code}`);
    try { await client.end(); } catch(e) {}
    return false;
  }
}

async function runTests() {
  console.log('🔍 Test des connexions PostgreSQL...\n');
  
  let success = false;
  for (const configItem of configs) {
    const result = await testConnection(configItem);
    if (result) {
      success = true;
      console.log(`\n🎉 Configuration qui fonctionne: ${configItem.name}`);
      break;
    }
  }
  
  if (!success) {
    console.log('\n❌ Aucune configuration n\'a fonctionné.');
    console.log('\n💡 Suggestions:');
    console.log('1. Vérifiez que Docker Desktop est en cours d\'exécution');
    console.log('2. Vérifiez que le conteneur PostgreSQL est démarré: docker ps');
    console.log('3. Vérifiez les logs: docker-compose logs postgres');
  }
}

runTests();