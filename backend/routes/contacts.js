const express = require("express");
const router = express.Router();
const multer = require("multer");
const XLSX = require("xlsx");

const Contact = require("../models/Contact");

const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), async (req, res) => {

  const workbook = XLSX.readFile(req.file.path);

  const sheet =
    workbook.Sheets[workbook.SheetNames[0]];

  const data =
    XLSX.utils.sheet_to_json(sheet);

  await Contact.insertMany(data);

  res.json({
    message: "Contacts Uploaded"
  });
});

router.get("/", async (req, res) => {

  const contacts =
    await Contact.find();

  res.json(contacts);
});

module.exports = router;