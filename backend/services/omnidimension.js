const axios = require("axios");

async function makeCall(phone) {

  try {

    const response = await axios.post(
      "https://backend.omnidim.io/api/v1/calls/dispatch",
      {
        agent_id: Number(process.env.AGENT_ID),
        to_number: phone
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OMNIDIM_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data;

  } catch (error) {

    console.log("OMNI ERROR:");

    console.log(
      error.response?.data || error.message
    );

    throw error;

  }

}

module.exports = makeCall;