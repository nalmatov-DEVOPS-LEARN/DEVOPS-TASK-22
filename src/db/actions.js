import { pool } from './index.js';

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
