import { useState, useEffect } from "react";
import { db } from "../../firebase/firebase";
import { doc, updateDoc } from "firebase/firestore";
import { FaCog } from "react-icons/fa";

const AdminSettings = ({ settings = {}, setSettings, onClose }) => {

  const [bwRate, setBwRate] = useState(settings.bwRate || 0);
  const [colorRate, setColorRate] = useState(settings.colorRate || 0);
  const [availability, setAvailability] = useState(settings.availability || "Offline");
  const [loading, setLoading] = useState(false);

  /* Sync settings */
  useEffect(() => {

    setBwRate(settings.bwRate || 0);
    setColorRate(settings.colorRate || 0);
    setAvailability(settings.availability || "Offline");

  }, [settings]);

  /* Close modal with ESC */
  useEffect(() => {

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Enter") saveSettings();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);

  });

  /* Save Settings */
  const saveSettings = async () => {

    if (bwRate <= 0 || colorRate <= 0) {
      alert("Rates must be greater than 0");
      return;
    }

    const newSettings = {
      bwRate: Number(bwRate),
      colorRate: Number(colorRate),
      availability
    };

    try {

      setLoading(true);

      await updateDoc(
        doc(db, "settings", "printer_settings"),
        newSettings
      );

      setSettings(newSettings);

      alert("Settings Updated Successfully");

      onClose();

    } catch (error) {

      console.error("Settings update failed:", error);
      alert("Failed to update settings");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50">

      <div className="bg-gray-900 border border-gray-700 rounded-xl p-8 w-96 shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-6">

          <FaCog className="text-cyan-400" />

          <h1 className="text-xl font-bold text-cyan-400">
            Printer Settings
          </h1>

        </div>

        {/* Availability */}
        <div className="mb-5">

          <label className="block mb-2 text-sm text-gray-300">
            Printer Availability
          </label>

          <select
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="p-2 bg-gray-800 rounded w-full border border-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
          </select>

        </div>

        {/* BW Rate */}
        <div className="mb-5">

          <label className="block mb-2 text-sm text-gray-300">
            Black & White Rate (TK)
          </label>

          <input
            type="number"
            min="1"
            value={bwRate}
            onChange={(e) => setBwRate(e.target.value)}
            className="p-2 bg-gray-800 rounded w-full border border-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />

        </div>

        {/* Color Rate */}
        <div className="mb-6">

          <label className="block mb-2 text-sm text-gray-300">
            Colour Rate (TK)
          </label>

          <input
            type="number"
            min="1"
            value={colorRate}
            onChange={(e) => setColorRate(e.target.value)}
            className="p-2 bg-gray-800 rounded w-full border border-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />

        </div>

        {/* Buttons */}
        <div className="flex gap-3">

          <button
            onClick={saveSettings}
            disabled={loading}
            className="flex-1 bg-cyan-600 hover:bg-cyan-500 transition py-2 rounded font-medium disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save"}
          </button>

          <button
            onClick={onClose}
            className="flex-1 bg-gray-700 hover:bg-gray-600 transition py-2 rounded"
          >
            Cancel
          </button>

        </div>

      </div>

    </div>

  );

};

export default AdminSettings;