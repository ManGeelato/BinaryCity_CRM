const db = require("./db");

const generateClientCode = (name, id) => {
  const words = name.trim().split(" ");
  const initials = words.map(w => w[0].toUpperCase()).join("");
  const paddedId = String(id).padStart(3, "0");
  return initials + paddedId;
};

const getAllClients = async () => {
  const result = await db.query("SELECT * FROM clients ORDER BY name ASC");
  return result.rows;
};

const createClient = async (name) => {
  // 1. Insert client first
  const insertResult = await db.query(
    "INSERT INTO clients (name) VALUES ($1) RETURNING *",
    [name]
  );

  const client = insertResult.rows[0];

  // 2. Generate code using returned ID
  const code = generateClientCode(client.name, client.id);

  // 3. Save code back to DB
  const updateResult = await db.query(
    "UPDATE clients SET code = $1 WHERE id = $2 RETURNING *",
    [code, client.id]
  );

  return updateResult.rows[0];
};

module.exports = { getAllClients, createClient };