const express = require("express");
const router = express.Router();

const Contact = require("../models/Contact");
const CallLog = require("../models/CallLog");

const makeCall =
  require("../services/omnidimension");

router.post("/start", async (req, res) => {

  try {

    const contacts =
      await Contact.find({
        status: "pending"
      });

    for (const contact of contacts) {

      try {

        let phone = contact.phone;

if (!phone.startsWith("+")) {
  phone = "+" + phone;
}

await makeCall(phone);

        await Contact.findByIdAndUpdate(
          contact._id,
          {
            status: "completed"
          }
        );

        await CallLog.create({

          name: contact.name,

          phone: contact.phone,

          status: "completed"

        });

      } catch (error) {

        await Contact.findByIdAndUpdate(
          contact._id,
          {
            status: "failed"
          }
        );

        await CallLog.create({

          name: contact.name,

          phone: contact.phone,

          status: "failed"

        });

      }

    }

    res.json({
      success: true
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false
    });

  }

});

module.exports = router;