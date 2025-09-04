import React from "react";

const SensorPopup = ({ sensor, onClose }) => {
  return (
    <div
      className={`absolute top-20 right-10 p-4 shadow-2xl rounded-lg w-80 z-[1000] border border-gray-500 text-gray-900 ${
        sensor["pm2.5"] <= 12
          ? "bg-green-400"
          : sensor["pm2.5"] <= 35
          ? "bg-yellow-400"
          : sensor["pm2.5"] <= 55
          ? "bg-orange-400"
          : "bg-red-500"
      }`}
      style={{ pointerEvents: "auto", position: "fixed" }}
    >
      <button className="absolute top-2 right-2 text-gray-800 font-bold" onClick={onClose}>
        ✖
      </button>
      <h3 className="text-lg font-bold">On {new Date().toLocaleString("en-US")}</h3>
      <p className="text-sm text-gray-700">Real-time</p>
      <p className="text-5xl font-bold mt-2">{sensor["pm2.5"]}</p>
    </div>
  );
};

export default SensorPopup;
