import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import * as XLSX from "xlsx";
import axios from "axios";

function UploadContacts() {

  const handleFile = async (e) => {

    try {

      const file = e.target.files[0];

      if (!file) return;

      const data = await file.arrayBuffer();

      const workbook = XLSX.read(data);

      const sheet =
        workbook.Sheets[
          workbook.SheetNames[0]
        ];

      const contacts =
        XLSX.utils.sheet_to_json(sheet);

      console.log(contacts);

      await axios.post(
        "http://localhost:5000/api/contacts/upload",
        contacts
      );

      alert("Contacts uploaded successfully");

    } catch (error) {

      console.error(error);

      alert("Upload failed");

    }

  };

  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl mb-5">
            Upload Contacts
          </h1>

          <input
            type="file"
            onChange={handleFile}
            className="border p-4 rounded"
          />

        </div>

      </div>

    </div>
  );
}

export default UploadContacts;