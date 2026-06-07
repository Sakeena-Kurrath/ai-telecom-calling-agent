function Navbar() {

  return (

    <div
      className="
      h-16
      bg-slate-800
      flex
      items-center
      justify-between
      px-6
      "
    >

      <h2 className="text-xl font-semibold">
        AI Telecom Voice Agent
      </h2>

      <button
        className="
        bg-red-500
        px-4
        py-2
        rounded
        "
      >
        Logout
      </button>

    </div>

  );
}

export default Navbar;