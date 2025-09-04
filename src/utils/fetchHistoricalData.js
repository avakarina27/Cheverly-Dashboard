import axios from "axios";

const API_KEY = "9ADB5C6C-A9B0-11EF-A261-42010A80000F" // Replace with actual key

export const fetchHistoricalData = async (sensorId) => {
  if (!sensorId) {
    console.error("❌ No sensor ID provided for historical data.");
    return [];
  }

  const endTimestamp = Math.floor(Date.now() / 1000); // Current time (Unix timestamp)
  const startTimestamp = endTimestamp - 7 * 24 * 60 * 60; // 7 days ago

  const url = `https://api.purpleair.com/v1/sensors/${sensorId}/history?start_timestamp=${startTimestamp}&end_timestamp=${endTimestamp}&average=1440&fields=pm2.5_atm`;

  try {
    const response = await axios.get(url, {
      headers: { "X-API-Key": API_KEY },
    });

    console.log("✅ API Response:", response.data);

    if (!response.data.data || response.data.data.length === 0) {
      console.warn("⚠️ No historical data available from API.");
      return [];
    }

    return response.data.data.map(entry => ({
      date: new Date(entry[0] * 1000).toLocaleDateString("en-US", { weekday: "short" }),
      pm25: entry[1] || 0, // Ensure PM2.5 value exists
    }));
  } catch (error) {
    console.error("❌ Error fetching historical data:", error);
    return [];
  }
};
