const express = require("express");
const router = express.Router();

const Contact = require("../models/Contact");

router.get("/", async (req, res) => {

  const totalContacts =
    await Contact.countDocuments();

  const completed =
    await Contact.countDocuments({
      status: "completed"
    });

  const pending =
    await Contact.countDocuments({
      status: "pending"
    });

  res.json({
    totalContacts,
    completed,
    pending,
    totalCalls: completed
  });

});

module.exports = router;