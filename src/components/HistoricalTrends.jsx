import React, { useEffect, useState } from "react";
import { 
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, ReferenceLine, Legend
} from "recharts";
import { fetchHistoricalData } from "../utils/fetchHistoricalData";

const HistoricalTrends = ({ selectedSensor }) => {
  const [historicalData, setHistoricalData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch Data When Sensor Changes OR Button is Clicked
  const loadHistoricalData = async () => {
    if (!selectedSensor || !selectedSensor.id) {
      console.warn("⚠️ No selected sensor. Cannot fetch historical data.");
      return;
    }

    setLoading(true);
    const data = await fetchHistoricalData(selectedSensor.id);
    console.log("📊 Formatted Data for Graph:", data);
    setHistoricalData(data);
    setLoading(false);
  };

  // Fetch Data Automatically When a New Sensor is Selected
  useEffect(() => {
    loadHistoricalData();
  }, [selectedSensor]);

  return (
    <div className="w-full h-[350px] md:h-[400px] bg-white p-4 rounded-lg shadow-lg flex flex-col items-center justify-center">

      {/* Fetch Button */}
      <button 
        onClick={loadHistoricalData}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Refresh Data
      </button>

      {/* Show Loading Indicator */}
      {loading ? (
        <p className="text-gray-500">Fetching data...</p>
      ) : historicalData.length > 0 ? (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={historicalData}>
            <XAxis dataKey="date" stroke="#555" />
            <YAxis stroke="#555" />
            <CartesianGrid stroke="#ccc" />
            <Tooltip />
            <Legend
              verticalAlign="bottom"
              align="center"
              wrapperStyle={{ paddingTop: "10px" }}
            />

            {/* EPA Reference Line (9 µg/m³) */}
            <ReferenceLine y={9} stroke="red" strokeDasharray="4 4" />

            {/* WHO Reference Line (5 µg/m³) */}
            <ReferenceLine y={5} stroke="green" strokeDasharray="4 4" />

            {/* PM2.5 Line */}
            <Line type="monotone" dataKey="pm25" stroke="#4A90E2" strokeWidth={2} name="PM2.5 (µg/m³)" />

            {/* Custom Legend Entries for EPA & WHO Limits */}
            <Line type="monotone" dataKey="EPA Limit (9 µg/m³)" stroke="red" strokeDasharray="4 4" legendType="line" />
            <Line type="monotone" dataKey="WHO Limit (5 µg/m³)" stroke="green" strokeDasharray="4 4" legendType="line" />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-gray-500">No historical data available.</p>
      )}
    </div>
  );
};

export default HistoricalTrends;
