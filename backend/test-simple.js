const client = new Client({
  host: 'localhost', // ✅ PAS 172.x.x.x
  port: 5432,
  user: 'autotrack',
  password: 'autotrack123',
  database: 'autotrack_db',
});