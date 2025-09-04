import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchSensorData } from "../utils/api";
import MiniMap from "./MiniMap";
import AQIStats from "./AQIStats";
import AlertsSection from "./AlertsSection";
import HistoricalTrends from "./HistoricalTrends";

const Home = () => {
  const [sensors, setSensors] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(sensors?sensors[0]:null); // User-selected location

  useEffect(() => {
    const loadSensors = async () => {
      const sensorData = await fetchSensorData();
      setSensors(sensorData);
      setSelectedLocation(sensorData[0]);
    };
    loadSensors();
  }, []);

  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero Section */}
      <div className="w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white text-center p-10">
        <h1 className="text-4xl font-bold">Maryland Air Quality Dashboard</h1>
        <p className="mt-2 text-lg">Live & historical air quality data from sensors across the state</p>
        <Link to="/map">
          <button className="mt-4 bg-white text-blue-600 px-6 py-3 rounded-lg font-bold shadow hover:bg-gray-100">
            View Full Map
          </button>
        </Link>
      </div>

      {/* Location Selector */}
      <div className="w-full flex justify-center mt-4">
        <select
          className="p-2 border rounded-lg"
          value={selectedLocation?.id || ""}
          onChange={(e) => {
            const sensor = sensors.find(s => s.id === parseInt(e.target.value));
            setSelectedLocation(sensor);
          }}
        >
          <option value="">Select a Location</option>
          {sensors.map(sensor => (
            <option key={sensor.id} value={sensor.id}>{sensor.name}</option>
          ))}
        </select>
      </div>

          {/* Alerts & Historical Trends */}
          <div className="w-full flex flex-col md:flex-row mt-6 px-4 md:px-10 gap-6">
        {/* Alerts Section - Pass Sensors & Selected Location */}
        <div className="w-full md:w-1/3 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Location Information</h2>
          <AlertsSection  selectedLocation={selectedLocation} />
        </div>

        {/* Historical Trends */}
        <div className="w-full md:w-2/3 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Last 1 Week Data</h2>
        <HistoricalTrends selectedSensor={selectedLocation} />
      </div>
      </div>

      {/* Main Content */}
      <div className="w-full flex flex-col md:flex-row mt-6 px-4 md:px-10 gap-6">
        {/* Interactive Map Preview */}
        <div className="w-full md:w-2/3 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Live Air Quality Map</h2>
          <MiniMap sensors={sensors} />
        </div>

        {/* Key AQI Stats */}
        <div className="w-full md:w-1/3 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Key AQI Stats</h2>
          <AQIStats sensors={sensors} />
        </div>
      </div>

  

      {/* Footer / Community Section */}
      <div className="w-full bg-gray-100 text-center py-10 mt-10">
        <h2 className="text-2xl font-bold text-gray-700">Get Involved</h2>
        <p className="mt-2 text-gray-600">Join our community to improve air quality monitoring.</p>
        <Link to="/contact">
          <button className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg font-bold shadow hover:bg-blue-700">
            Contact Us
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
