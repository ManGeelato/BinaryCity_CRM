const clientModel = require("../models/clientModel");
const clientContactModel = require("../models/clientContactModel");


// get method to fetch all clients
const getClients = async (req, res) => {
  try {
    const clients = await clientModel.getAllClients();
    if (clients.length === 0) {
      return res.json({ message: "No client(s) found", data: [] });
    }
    res.json(clients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// add method to create a new client
const addClient = async (req, res) => {
  try {
    const { name } = req.body;
    const newClient = await clientModel.createClient(name);
    res.json(newClient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Link
const linkContact = async (req, res) => {
  try {
    const { clientId } = req.params;
    const { contactId } = req.body;

    await clientContactModel.linkContactToClient(clientId, contactId);

    res.json({ message: "Contact linked successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get contacts for client
const getClientContacts = async (req, res) => {
  try {
    const { clientId } = req.params;

    const contacts = await clientContactModel.getContactsByClient(clientId);

    if (contacts.length === 0) {
      return res.json({ message: "No contact(s) found", data: [] });
    }

    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Unlink
const unlinkContact = async (req, res) => {
  try {
    const { clientId, contactId } = req.params;

    await clientContactModel.unlinkContactFromClient(clientId, contactId);

    res.json({ message: "Contact unlinked successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getClients, addClient, linkContact, getClientContacts, unlinkContact };