import h2 from 'h2';
console.log('h2 exports:', Object.keys(h2));
if (h2.Database) {
  console.log('Creating database...');
  const db = new h2.Database();
  console.log('Database created!');
} else {
  console.log('Trying different approach...');
}
