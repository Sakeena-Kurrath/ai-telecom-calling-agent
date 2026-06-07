
const express = require("express");
const router = express.Router();

const Contact =
  require("../models/Contact");

router.post("/upload", async (req, res) => {

  console.log("BODY RECEIVED:");
  console.log(req.body);

  try {

    const result =
      await Contact.insertMany(req.body);

    console.log("INSERTED:");
    console.log(result);

    res.json({
      success: true
    });

  } catch (error) {

    console.log("ERROR:");
    console.log(error);

    res.status(500).json({
      success: false
    });

  }

});

router.get("/", async (req, res) => {

  const contacts = await Contact.find();

  res.json(contacts);

});



module.exports = router;