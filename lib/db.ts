import postgres from 'postgres';

const connection = process.env.DATABASE_URL;

export const sql = postgres(connection || 'postgresql://localhost:5432/postgres', {
  ssl: connection ? 'require' : undefined,
  max: 10
});
