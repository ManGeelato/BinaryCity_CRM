const db = require("./db");

const getAllContacts = async () => {
  const result = await db.query("SELECT * FROM contacts ORDER BY first_name ASC");
  return result.rows;
};

const createContact = async (first_name, last_name, email) => {
  const result = await db.query(
    "INSERT INTO contacts (first_name, last_name, email) VALUES ($1, $2, $3) RETURNING *",
    [first_name, last_name, email]
  );
  return result.rows[0];
};

module.exports = { getAllContacts, createContact };