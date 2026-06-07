const express = require("express");
const router = express.Router();
const axios = require("axios");

const Contact =
 require("../models/Contact");

const CallLog =
 require("../models/CallLog");

router.post("/start", async (req,res)=>{

 const contacts =
 await Contact.find();

 for(const contact of contacts){

   await axios.post(
   "https://backend.omnidim.io/api/v1/calls/dispatch",

   {
      agent_id:
      process.env.AGENT_ID,

      to_number:
      contact.phone
   },

   {
      headers:{
       Authorization:
       `Bearer ${process.env.OMNIDIM_API_KEY}`
      }
   });

   await CallLog.create({
      contactName:
      contact.name,

      phone:
      contact.phone,

      status:
      "Initiated"
   });
 }

 res.json({
   message:
   "Campaign Started"
 });

});

module.exports = router;