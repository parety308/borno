import { useEffect, useRef } from "react";
import { FaLock } from "react-icons/fa";

const AdminModal = ({
  code,
  setCode,
  verifyCode,
  error,
  close
}) => {

  const inputRef = useRef(null);

  /* Auto focus input */
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  /* Close with ESC */
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") close();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [close]);

  const handleSubmit = () => {
    if (!code.trim()) return;
    verifyCode();
  };

  return (

    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="bg-gray-900 border border-gray-700 p-6 rounded-xl w-80 shadow-2xl">

        {/* Header */}
        <div className="flex items-center gap-2 mb-4">

          <FaLock className="text-cyan-400" />

          <h2 className="text-lg font-semibold">
            Admin Authentication
          </h2>

        </div>

        {/* Input */}
        <input
          ref={inputRef}
          type="password"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="Enter Admin PIN"
          className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 mb-3"
        />

        {/* Error */}
        {error && (
          <p className="text-red-400 text-sm mb-3">
            {error}
          </p>
        )}

        {/* Buttons */}
        <div className="flex gap-3">

          <button
            onClick={handleSubmit}
            className="flex-1 bg-cyan-600 hover:bg-cyan-500 transition py-2 rounded font-medium"
          >
            Confirm
          </button>

          <button
            onClick={close}
            className="flex-1 bg-gray-700 hover:bg-gray-600 transition py-2 rounded"
          >
            Cancel
          </button>

        </div>

      </div>

    </div>

  );

};

export default AdminModal;