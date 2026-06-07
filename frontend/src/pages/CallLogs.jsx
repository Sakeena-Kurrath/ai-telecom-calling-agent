import { useEffect, useState }
from "react";

import axios from "axios";

import Sidebar from
"../components/Sidebar";

import Navbar from
"../components/Navbar";

function CallLogs() {

  const [logs, setLogs] =
  useState([]);

  useEffect(() => {

    axios.get(
      "http://localhost:5000/api/calllogs"
    )
    .then((res) => {

      setLogs(res.data);

    });

  }, []);

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl mb-6">
            Call Logs
          </h1>

          <table
          className="w-full border">

            <thead>

              <tr>

                <th>Name</th>

                <th>Phone</th>

                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              {logs.map((log) => (

                <tr key={log._id}>

                  <td>
                    {log.name}
                  </td>

                  <td>
                    {log.phone}
                  </td>

                  <td>
                    {log.status}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default CallLogs;