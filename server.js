const express = require("express");
const cors = require("cors");
const clientRoutes = require("./routes/clientRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

// application middleware here
app.use(cors());
app.use(express.json());

// application routes here
app.use("/clients", clientRoutes);
app.use("/contacts", contactRoutes);

// rendering frontend
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send("CRM API running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});