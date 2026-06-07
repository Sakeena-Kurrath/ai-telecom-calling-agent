const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const contactRoutes = require("./routes/contactRoutes");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI);

mongoose.connection.once("open", () => {
  console.log(
    "Mongo Connected:",
    mongoose.connection.name
  );
});

app.use("/contacts", require("./routes/contacts"));
app.use("/calls", require("./routes/calls"));
app.use("/api/contacts", contactRoutes);
app.use("/api/campaigns", require("./routes/campaigns"));

app.use("/api/campaigns", require("./routes/campaigns"));
app.use("/api/dashboard",require("./routes/dashboard"));
app.use("/api/calllogs",require("./routes/calllogs"));

app.listen(5000, () => {
  console.log("Server Running");
});