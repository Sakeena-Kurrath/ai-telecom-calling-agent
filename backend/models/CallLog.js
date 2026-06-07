const mongoose = require("mongoose");

const CallLogSchema =
new mongoose.Schema({

  name: String,

  phone: String,

  status: String,

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports =
mongoose.model(
  "CallLog",
  CallLogSchema
);