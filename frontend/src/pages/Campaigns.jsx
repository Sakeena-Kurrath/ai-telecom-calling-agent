import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import axios from "axios";

function Campaigns() {

  const startCampaign = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/campaigns/start"
      );

      alert("Campaign Started");

    } catch (error) {

      console.error(error);

      alert("Failed to start campaign");

    }

  };

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl mb-5">
            Campaigns
          </h1>

          <button
            onClick={startCampaign}
            className="
            bg-green-600
            px-6
            py-3
            rounded
            "
          >
            Start Calling
          </button>

        </div>

      </div>

    </div>

  );
}

export default Campaigns;