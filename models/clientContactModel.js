const db = require("./db");

const linkContactToClient = async (clientId, contactId) => {
  await db.query(
    "INSERT INTO client_contacts (client_id, contact_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
    [clientId, contactId]
  );
};

const getContactsByClient = async (clientId) => {
  const result = await db.query(
    `SELECT c.* FROM contacts c
     JOIN client_contacts cc ON c.id = cc.contact_id
     WHERE cc.client_id = $1`,
    [clientId]
  );
  return result.rows;
};

const unlinkContactFromClient = async (clientId, contactId) => {
  await db.query(
    "DELETE FROM client_contacts WHERE client_id = $1 AND contact_id = $2",
    [clientId, contactId]
  );
};

module.exports = {
  linkContactToClient,
  getContactsByClient,
  unlinkContactFromClient,
};