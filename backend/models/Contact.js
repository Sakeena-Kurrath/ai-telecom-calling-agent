const mongoose = require("mongoose");

const ContactSchema = new mongoose.Schema({
  name: String,
  phone: String,
  status: {
    type: String,
    default: "pending"
  }
});

module.exports = mongoose.model(
  "Contact",
  ContactSchema
);