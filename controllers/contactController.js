const contactModel = require("../models/contactModel");

const getContacts = async (req, res) => {
  try {
    const contacts = await contactModel.getAllContacts();
    if (contacts.length === 0) {
      return res.json({ message: "No contact(s) found", data: [] });
    }
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const addContact = async (req, res) => {
  try {
    const { first_name, last_name, email } = req.body;
    const newContact = await contactModel.createContact(first_name, last_name, email);
    res.json(newContact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getContacts, addContact };