const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const cardRoutes = require("./routes/cards.routes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/cards", cardRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server running on port 3000");
});
