import postgres from 'postgres';
import { readFileSync } from 'fs';
import path from 'path';

const sql = postgres(process.env.DATABASE_URL!, { ssl: 'require' });

const members = [
  ['Kike', null, '2000-03-29'],
  ['Ana', null, '2000-04-21'],
  ['Carlos', null, '2000-04-28'],
  ['Ingrit', null, '2000-06-03'],
  ['Diana', null, '2000-06-05'],
  ['Cristhian', null, '2000-07-05'],
  ['Hans', null, '2000-08-13'],
  ['Fio', null, '2000-08-21'],
  ['Heidy', null, '2000-08-28'],
  ['Abi', null, '2000-10-07'],
  ['Raúl', null, '2000-10-26'],
  ['Valeria', null, '2000-11-26']
];

async function main() {
  const schema = readFileSync(path.join(process.cwd(), 'lib/schema.sql'), 'utf8');
  await sql.unsafe(schema);

  for (const [name, nickname, birthday] of members) {
    await sql`
      INSERT INTO members (name, nickname, birthday)
      SELECT ${name}, ${nickname}, ${birthday}
      WHERE NOT EXISTS (SELECT 1 FROM members WHERE name = ${name})
    `;
  }

  console.log('Seed completado');
  await sql.end();
}

main();
