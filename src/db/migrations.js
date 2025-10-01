import { pool } from './index';

export async function addInstance(instanceId) {
  const query = 'INSERT INTO instances (instance_id) VALUES ($1) RETURNING *';
  const values = [instanceId];
  const result = await pool.query(query, values);
  return result.rows[0];
}

export async function deleteInstance(instanceId) {
  const query = 'DELETE FROM instances WHERE instance_id = $1 RETURNING *';
  const values = [instanceId];
  const result = await pool.query(query, values);
  return result.rows[0];
}

export async function getAllInstances() {
  const result = await pool.query('SELECT * FROM instances');
  return result.rows;
}

export const createTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS instances (
      id SERIAL PRIMARY KEY,
      instance_id VARCHAR(100) UNIQUE NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `;

  try {
    await pool.query(query);
    console.log("Table \"instances\" has been created or already exists.");
  } catch (err) {
    console.error("Error creating table:", err.message);
  } finally {
    await pool.end();
  }
};