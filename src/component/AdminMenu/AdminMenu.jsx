import { FaPlay, FaStop, FaCog, FaSignOutAlt } from "react-icons/fa";

const AdminMenu = ({ startPrinting, stopPrinting, openSettings, closeMenu }) => {

  return (

    <div className="absolute top-16 right-8 w-52 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl z-40 overflow-hidden">

      <button
        onClick={startPrinting}
        className="flex items-center gap-3 w-full text-left px-4 py-3 hover:bg-gray-800 transition"
      >
        <FaPlay className="text-green-400 text-sm" />
        Start Printing
      </button>

      <button
        onClick={stopPrinting}
        className="flex items-center gap-3 w-full text-left px-4 py-3 hover:bg-gray-800 transition"
      >
        <FaStop className="text-red-400 text-sm" />
        Stop Printing
      </button>

      <div className="border-t border-gray-700"></div>

      <button
        onClick={openSettings}
        className="flex items-center gap-3 w-full text-left px-4 py-3 hover:bg-gray-800 transition"
      >
        <FaCog className="text-cyan-400 text-sm" />
        Printer Settings
      </button>

      <div className="border-t border-gray-700"></div>

      <button
        onClick={closeMenu}
        className="flex items-center gap-3 w-full text-left px-4 py-3 hover:bg-gray-800 transition text-red-400"
      >
        <FaSignOutAlt className="text-sm" />
        Logout
      </button>

    </div>

  );

};

export default AdminMenu;