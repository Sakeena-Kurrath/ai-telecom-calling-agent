import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import UploadContacts from "./pages/UploadContacts";
import Contacts from "./pages/Contacts";
import Campaigns from "./pages/Campaigns";
import CallLogs from "./pages/CallLogs";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/upload" element={<UploadContacts />} />
      <Route path="/contacts" element={<Contacts />} />
      <Route path="/campaigns" element={<Campaigns />} />
      <Route path="/logs" element={<CallLogs />} />
    </Routes>
  );
}

export default App;