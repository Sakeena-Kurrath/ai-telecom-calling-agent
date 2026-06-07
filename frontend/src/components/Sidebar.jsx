import {
  LayoutDashboard,
  Upload,
  Users,
  Phone,
  FileText
} from "lucide-react";

import { Link } from "react-router-dom";

function Sidebar() {

  return (

    <div className="w-64 h-screen bg-slate-900 p-5">

      <h1 className="text-2xl font-bold mb-10">
        AI Caller
      </h1>

      <div className="flex flex-col gap-5">

        <Link
          to="/"
          className="flex gap-3"
        >
          <LayoutDashboard />
          Dashboard
        </Link>

        <Link
          to="/upload"
          className="flex gap-3"
        >
          <Upload />
          Upload Contacts
        </Link>

        <Link
          to="/contacts"
          className="flex gap-3"
        >
          <Users />
          Contacts
        </Link>

        <Link
          to="/campaigns"
          className="flex gap-3"
        >
          <Phone />
          Campaigns
        </Link>

        <Link
          to="/logs"
          className="flex gap-3"
        >
          <FileText />
          Call Logs
        </Link>

      </div>

    </div>
  );
}

export default Sidebar;