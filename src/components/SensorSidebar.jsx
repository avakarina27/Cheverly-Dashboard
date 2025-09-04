import React from "react";
import { getPm25Color } from "../utils/utils";

const SensorSidebar = ({ sensors, onSensorSelect }) => {
  return (
    <div className="w-1/3 bg-white p-4 shadow-md overflow-y-auto z-10">
      <h2 className="text-2xl font-bold mb-4">Sensor Locations</h2>
      {sensors.map((sensor) => (
        <div
          key={sensor.id}
          className="flex justify-between items-center p-3 mb-2 bg-gray-100 rounded-lg shadow cursor-pointer hover:bg-gray-200"
          onClick={() => onSensorSelect(sensor)}
        >
          <span className="text-lg font-medium">{sensor.name}</span>
          <span
            className={`px-3 py-1 text-white rounded`}
            style={{ backgroundColor: getPm25Color(sensor["pm2.5"]) }}
          >
            {sensor["pm2.5"]}
          </span>
        </div>
      ))}
    </div>
  );
};

export default SensorSidebar;
