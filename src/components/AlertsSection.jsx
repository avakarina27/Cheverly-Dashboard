import React from "react";

// Function to determine alert details based on AQI
const getAlertDetails = (aqi) => {
  if (aqi <= 50) {
    return { message: "✅ Air quality is good. Enjoy outdoor activities!", bgColor: "bg-green-100", textColor: "text-green-800", borderColor: "border-green-400", icon: "🌿" };
  } else if (aqi <= 100) {
    return { message: "⚠️ Moderate air quality. Sensitive groups should limit outdoor exposure.", bgColor: "bg-yellow-100", textColor: "text-yellow-800", borderColor: "border-yellow-400", icon: "⚠️" };
  } else if (aqi <= 150) {
    return { message: "🛑 Unhealthy for sensitive groups. Avoid prolonged outdoor activities.", bgColor: "bg-orange-100", textColor: "text-orange-800", borderColor: "border-orange-400", icon: "🚨" };
  } else {
    return { message: "🚨 Unhealthy air quality! Everyone should limit outdoor exposure.", bgColor: "bg-red-100", textColor: "text-red-800", borderColor: "border-red-400", icon: "🔥" };
  }
};

const AlertsSection = ({  selectedLocation }) => {
  if (selectedLocation==null) return <p className="text-gray-500 text-center">Loading air quality data...</p>;

  // Get AQI for Selected Location or Use Worst AQI if None Selected
  let location = "Maryland";
  let selectedSensor = selectedLocation; // Default to first sensor

  if (selectedLocation) {
    location = selectedSensor.name;
  } else {
    // Show the worst AQI in the state if no selection is made
    location = selectedSensor.name;
  }

  const aqi = selectedSensor["pm2.5"];
  const { message, bgColor, textColor, borderColor, icon } = getAlertDetails(aqi);

  return (
    <div className={`p-4 ${bgColor} border-l-4 ${borderColor} rounded-lg shadow-md`}>
      <h2 className={`text-lg font-semibold ${textColor} flex items-center`}>
        {icon} Air Quality Alert for {location}
      </h2>
      <p className="text-gray-700 mt-2">{message}</p>
      <p className="text-gray-600 text-sm">PM2.5: {aqi} µg/m³</p>
    </div>
  );
};

export default AlertsSection;
