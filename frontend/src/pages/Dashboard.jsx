import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";

function Dashboard() {

  const [stats, setStats] =
    useState({
      totalContacts: 0,
      totalCalls: 0,
      completed: 0,
      pending: 0
    });

  useEffect(() => {

    axios
      .get(
        "http://localhost:5000/api/dashboard"
      )
      .then((res) => {

        setStats(res.data);

      });

  }, []);

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl mb-8">
            Dashboard
          </h1>

          <div className="grid grid-cols-4 gap-6">

            <StatCard
              title="Contacts"
              value={stats.totalContacts}
            />

            <StatCard
              title="Calls"
              value={stats.totalCalls}
            />

            <StatCard
              title="Completed"
              value={stats.completed}
            />

            <StatCard
              title="Pending"
              value={stats.pending}
            />

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;