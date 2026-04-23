const express = require("express");
const router = express.Router();
const clientController = require("../controllers/clientController");

router.get("/", clientController.getClients);
router.post("/", clientController.addClient);
router.post("/:clientId/contacts", clientController.linkContact);
router.get("/:clientId/contacts", clientController.getClientContacts);
router.delete("/:clientId/contacts/:contactId", clientController.unlinkContact);

module.exports = router;