const express =
require("express");

const router =
express.Router();

const CallLog =
require("../models/CallLog");

router.get(
  "/",
  async (req, res) => {

    const logs =
      await CallLog.find()
      .sort({
        createdAt: -1
      });

    res.json(logs);

  }
);

module.exports = router;