import React from "react";
import { convertPM25toAQI } from "../utils/convertPM25toAQI";

const AQIStats = ({ sensors }) => {
  if (!sensors.length) return <p className="text-gray-500 text-center">Loading data...</p>;

  // Sort Sensors by PM2.5 Value
  const sortedSensors = [...sensors].sort((a, b) => a["pm2.5"] - b["pm2.5"]);
  const cleanest = sortedSensors[0];
  const mostPolluted = sortedSensors[sortedSensors.length - 1];

  // Convert PM2.5 to AQI
  const cleanestAQI = convertPM25toAQI(cleanest["pm2.5"]);
  const mostPollutedAQI = convertPM25toAQI(mostPolluted["pm2.5"]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg w-full text-gray-900">
      <h2 className="text-xl font-semibold mb-4 text-center">🌍 Air Quality Summary</h2>

      {/* AQI Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Cleanest Location */}
        <div className="bg-green-100 p-4 rounded-md shadow-md flex flex-col items-center">
          <p className="text-lg font-semibold text-green-800">🌱 Cleanest Location</p>
          <p className="text-sm text-gray-600">{cleanest.name}</p>
          <p className="text-2xl font-bold text-green-700">{cleanestAQI} AQI</p>
          <p className="text-sm text-gray-500">{cleanest["pm2.5"]} µg/m³ PM2.5</p>
        </div>

        {/* Most Polluted Location */}
        <div className="bg-red-100 p-4 rounded-md shadow-md flex flex-col items-center">
          <p className="text-lg font-semibold text-red-800">🔥 Most Polluted Location</p>
          <p className="text-sm text-gray-600">{mostPolluted.name}</p>
          <p className="text-2xl font-bold text-red-700">{mostPollutedAQI} AQI</p>
          <p className="text-sm text-gray-500">{mostPolluted["pm2.5"]} µg/m³ PM2.5</p>
        </div>
      </div>

      {/* Total Active Sensors */}
      <div className="mt-6 p-3 bg-gray-100 rounded-lg shadow-md text-center">
        <p className="text-lg font-semibold text-gray-700">📡 Total Active Sensors</p>
        <p className="text-3xl font-bold text-blue-700">{sensors.length}</p>
      </div>
    </div>
  );
};

export default AQIStats;
