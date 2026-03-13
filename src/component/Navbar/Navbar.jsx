import { FaPrint, FaCircle, FaUserShield } from "react-icons/fa";

const Navbar = ({ settings = {}, time, onAdminClick }) => {

  const availability = settings?.availability || "Offline";

  return (

    <div className="h-16 bg-gradient-to-r from-[#020617] to-[#0f172a] border-b border-gray-800 flex items-center justify-between px-8">

      {/* Left Logo */}
      <div className="flex items-center gap-3">

        <FaPrint className="text-cyan-400 text-xl" />

        <div>
          <h2 className="text-lg font-semibold">
            Cyfer Print Center
          </h2>

          <p className="text-xs text-gray-400">
            Smart Printing Display
          </p>
        </div>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6 text-sm">

        {/* Printer Status */}
        <div className="flex items-center gap-2 bg-gray-800 px-3 py-1 rounded-full">

          <FaCircle
            className={`text-xs ${
              availability === "Online"
                ? "text-green-400"
                : "text-red-400 animate-pulse"
            }`}
          />

          <span>{availability}</span>

        </div>

        {/* Time */}
        <div className="bg-gray-800 px-3 py-1 rounded-lg font-mono">

          {time.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
          })}

        </div>

        {/* Admin Button */}
        <button
          onClick={onAdminClick}
          className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 hover:scale-105 transition px-3 py-1 rounded-lg"
        >
          <FaUserShield />
          Admin
        </button>

      </div>

    </div>

  );

};

export default Navbar;