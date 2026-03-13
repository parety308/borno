import React, { useEffect, useState } from "react";
import {
  FaPrint,
  FaUser,
  FaFileAlt,
  FaLayerGroup,
  FaClock
} from "react-icons/fa";

const Content = ({ settings = {}, currentJob = null, queue = [] }) => {

  const {
    availability = "Offline",
    bwRate = 0,
    colorRate = 0
  } = settings;

  const isOnline = availability === "Online";

  const [progress, setProgress] = useState(0);

  /* Progress simulation */
  useEffect(() => {

    if (!currentJob) {
      setProgress(0);
      return;
    }

    setProgress(0);

    const interval = setInterval(() => {

      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 5;
      });

    }, 1000);

    return () => clearInterval(interval);

  }, [currentJob]);

  /* Format Firestore timestamp */
  const formatTime = (timestamp) => {

    const date = timestamp?.toDate?.();
    if (!date) return "";

    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

  };

  /* Estimate waiting time */
  const estimateWait = (pages) => {

    return Math.ceil((pages || 0) * 2 / 60);

  };

  return (

    <div className="h-full flex flex-col gap-6 p-6 text-white">

      {/* Header */}
      <div>

        <h1 className="text-xl font-semibold">
          Print Dashboard
        </h1>

        <p className="text-sm text-gray-400">
          Monitor printer status and manage print queue
        </p>

      </div>


      {/* Metrics */}
      <div className="grid grid-cols-3 gap-4">

        {/* Printer Status */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 rounded-xl border border-gray-800 shadow">

          <p className="text-gray-400 text-sm">
            Printer
          </p>

          <div className="flex items-center justify-between mt-1">

            <span className="font-semibold">
              Status
            </span>

            <span
              className={`text-xs px-2 py-1 rounded-full ${
                isOnline
                  ? "bg-green-500/20 text-green-400"
                  : "bg-red-500/20 text-red-400 animate-pulse"
              }`}
            >
              {availability}
            </span>

          </div>

        </div>


        {/* BW Rate */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 rounded-xl border border-gray-800 shadow">

          <p className="text-gray-400 text-sm">
            BW Rate
          </p>

          <p className="text-xl font-semibold mt-1 text-cyan-400">
            {bwRate} TK
          </p>

        </div>


        {/* Color Rate */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 rounded-xl border border-gray-800 shadow">

          <p className="text-gray-400 text-sm">
            Color Rate
          </p>

          <p className="text-xl font-semibold mt-1 text-purple-400">
            {colorRate} TK
          </p>

        </div>

      </div>


      {/* Current Job */}
      <div className="bg-gradient-to-br from-green-900/30 to-gray-900 border border-green-700 p-5 rounded-xl shadow">

        <h2 className="flex items-center gap-2 text-green-400 font-semibold mb-4">
          <FaClock />
          Currently Printing
        </h2>

        {!currentJob ? (

          <div className="text-gray-400 text-sm text-center py-6">
            No job is printing
          </div>

        ) : (

          <div className="bg-green-500/10 border border-green-500/20 p-4 rounded-lg space-y-2 text-sm">

            <p className="flex items-center gap-2">
              <FaUser className="text-gray-400" />
              {currentJob.clientName}
            </p>

            <p className="flex items-center gap-2">
              <FaFileAlt className="text-gray-400" />
              {currentJob.fileName || "Document"}
            </p>

            <p className="text-gray-400">
              Pages: {currentJob.pages}
            </p>

            <p className="text-gray-400">
              Type: {currentJob.printType?.toUpperCase()}
            </p>

            <p className="text-gray-400">
              Price: {currentJob.price} TK
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-700 h-2 rounded mt-3">

              <div
                className="bg-green-500 h-2 rounded transition-all duration-500"
                style={{ width: `${progress}%` }}
              />

            </div>

          </div>

        )}

      </div>


      {/* Queue */}
      <div className="flex-1 bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-800 p-5 rounded-xl shadow overflow-y-auto">

        <h2 className="flex items-center gap-2 font-semibold mb-4">
          <FaLayerGroup />
          Print Queue ({queue.length})
        </h2>

        <p className="text-xs text-gray-500 mb-3">
          Showing next 5 jobs
        </p>

        {queue.length === 0 ? (

          <div className="text-center text-gray-500 py-10">

            <FaPrint className="mx-auto text-xl mb-2 opacity-40" />

            No pending jobs

          </div>

        ) : (

          <div className="flex flex-col gap-3">

            {queue.map((job, index) => (

              <div
                key={job.id}
                className={`flex items-center justify-between bg-gray-800 hover:bg-gray-700 transition p-3 rounded-lg ${
                  index === 0 ? "border border-cyan-500" : ""
                }`}
              >

                <div className="flex items-center gap-3">

                  <span className="bg-cyan-500 text-black text-xs font-bold px-2 py-1 rounded">
                    {index + 1}
                  </span>

                  <div className="text-sm">

                    <p className="font-medium">
                      {job.clientName}
                    </p>

                    <p className="text-gray-400 text-xs">
                      {job.pages} pages • {job.printType?.toUpperCase()}
                    </p>

                    <p className="text-gray-500 text-xs">
                      {formatTime(job.createdAt)}
                    </p>

                    <p className="text-gray-500 text-xs">
                      ~{estimateWait(job.pages)} min wait
                    </p>

                  </div>

                </div>

                <FaPrint className="text-gray-500" />

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

};

export default Content;