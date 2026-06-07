import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Contacts() {

  const [contacts, setContacts] = useState([]);

  useEffect(() => {

    fetchContacts();

  }, []);

  const fetchContacts = async () => {

    const res = await axios.get(
      "http://localhost:5000/api/contacts"
    );

    setContacts(res.data);

  };

  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl mb-5">
            Contacts
          </h1>

          <table className="w-full border">

            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {contacts.map((contact) => (

                <tr key={contact._id}>

                  <td>{contact.name}</td>

                  <td>{contact.phone}</td>

                  <td>{contact.status}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Contacts;
