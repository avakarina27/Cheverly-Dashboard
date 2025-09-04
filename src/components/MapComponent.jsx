import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import axios from "axios";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// API Key (Replace with your actual API Key)
const API_KEY = "9ADB5C6C-A9B0-11EF-A261-42010A80000F";


    let SENSOR_LIST = [];
    export const fetchSensorList=async()=>{
      const group_id=2614;
      const url=`https://api.purpleair.com/v1/groups/${group_id}`;
      const headers = { "X-API-Key": API_KEY };
      try {
        const response = await axios.get(url, { headers });
        SENSOR_LIST = response.data.members.map(sensor => sensor.sensor_index);
    return SENSOR_LIST;
      } catch (error) {
        console.error("Error fetching sensor data:", error);
        return [];
      }
    }

    
 SENSOR_LIST=await fetchSensorList();

// PM2.5 Data Fields
const FIELDS = [
  "pm2.5", "pm2.5_10minute", "pm2.5_30minute", "pm2.5_60minute",
  "temperature", "humidity", "pressure"
];

// Fetch Sensor Data from API
const fetchSensorData = async () => {
  const fields = [
    "sensor_index", "name", "latitude", "longitude",
    "humidity", "temperature", "pressure",
    "pm2.5", "pm2.5_10minute", "pm2.5_30minute", "pm2.5_60minute"
  ];
  
  const url = `https://api.purpleair.com/v1/sensors?fields=${fields.join(",")}&show_only=${SENSOR_LIST.join(",")}`;
  const headers = { "X-API-Key": API_KEY };

  try {
    const response = await axios.get(url, { headers });
    const { fields: responseFields, data } = response.data;
    return parseSensorData(responseFields, data).filter(sensor => {
      // Filter out sensors with any PM value > 500
      return ["pm2.5", "pm2.5_10minute", "pm2.5_30minute", "pm2.5_60minute"].every(field => {
        const val = sensor[field];
        return typeof val === "number" && val <= 500;
      });
    });
  } catch (error) {
    console.error("Error fetching sensor data:", error);
    return [];
  }
};

const parseSensorData = (fields, data) => {
  return data.map(row => {
    const sensor = {};
    fields.forEach((field, index) => {
      sensor[field] = row[index];
    });

    return {
      ...sensor,
      id: sensor.sensor_index,
      lat: sensor.latitude || null,
      lng: sensor.longitude || null
    };
  });
};


// Get PM2.5 Color Coding
const getPm25Color = (value) => {
  if (value <= 12) return "#2ecc71"; // Green - Good
  if (value <= 35) return "#f1c40f"; // Yellow - Moderate
  if (value <= 55) return "#e67e22"; // Orange - Unhealthy for Sensitive Groups
  return "#e74c3c"; // Red - Unhealthy
};


  

// Create Custom Circular Marker Icons
const createCircleIcon = (pm25) => {
  return L.divIcon({
    className: "custom-marker",
    html: `<div style="
      background-color: ${getPm25Color(pm25)};
      width: 35px;
      height: 35px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 14px;
      font-weight: bold;
      border: 2px solid white;
      box-shadow: 0px 0px 10px rgba(0,0,0,0.2);
      ">${pm25}</div>`,
    iconSize: [35, 35],
    iconAnchor: [17, 17], 
  });
};

// New function to create a highlighted marker icon
const createHighlightedCircleIcon = (pm25) => {
  return L.divIcon({
    className: "custom-marker-highlighted",
    html: `<div style="
      background-color: ${getPm25Color(pm25)};
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 14px;
      font-weight: bold;
      border: 4px solid #fff;
      box-shadow: 0px 0px 20px rgba(0,255,255,0.7);
      ">${pm25}</div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
};

// Haversine distance and Search Address
const createIcon = (pm25, isSelected = false) => {
  const size = isSelected ? 40 : 35;
  const border = isSelected ? '4px solid #fff' : '2px solid white';
  const shadow = isSelected ? '0px 0px 20px rgba(0,255,255,0.7)' : '0px 0px 10px rgba(0,0,0,0.2)';
  const anchor = size / 2;

  return L.divIcon({
    className: `custom-marker${isSelected ? '-highlighted' : ''}`,
    html: `<div style="
      background-color: ${getPm25Color(pm25)};
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 14px;
      font-weight: bold;
      border: ${border};
      box-shadow: ${shadow};
      ">${pm25}</div>`,
    iconSize: [size, size],
    iconAnchor: [anchor, anchor], 
  });
};

function haversineDistance(lat1, lon1, lat2, lon2) {
  const toRad = (x) => x * Math.PI / 180;
  const R = 6371;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return distance;
}

const MapComponent = () => {
  const [sensors, setSensors] = useState([]);
  const [selectedSensor, setSelectedSensor] = useState(null);
  const [map, setMap] = useState(null);
  const [searchAddress, setSearchAddress] = useState('');
  const [searchResult, setSearchResult] = useState(null);

  const handleSensorClick = (sensor) => {
    setSelectedSensor(sensor);
    if (sensor && map) {
      map.flyTo([sensor.lat, sensor.lng], 15, { animate: true, duration: 1.5 });
    }
  };
  
  const FlyToSensor = ({ sensor }) => {
    const map = useMap();
    useEffect(() => {
      if (sensor) {
        map.flyTo([sensor.lat, sensor.lng], 15, { animate: true, duration: 1.5 });
      }
    }, [sensor, map]);
    return null;
  };
  
  const FlyToLocation = ({ location }) => {
    const map = useMap();
    useEffect(() => {
      if (location) {
        map.flyTo(location, 15, { animate: true, duration: 1.5 });
      }
    }, [location, map]);
    return null;
  };
  
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchAddress) return;

    try {
      const response = await axios.get(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchAddress)}`);
      if (response.data?.length > 0) {
        const { lat, lon } = response.data[0];
        const newLocation = [parseFloat(lat), parseFloat(lon)];
        setSearchResult(newLocation);
        findNearestSensor(newLocation);
      } else {
        alert("Address not found.");
      }
    } catch (error) {
      console.error("Error geocoding address:", error);
      alert("Error searching for address. Please try again.");
    }
  };

  const findNearestSensor = (location) => {
    if (!sensors?.length) return;

    let nearestSensor = sensors[0];
    let minDistance = haversineDistance(location[0], location[1], nearestSensor.lat, nearestSensor.lng);

    for (let i = 1; i < sensors.length; i++) {
      const sensor = sensors[i];
      const distance = haversineDistance(location[0], location[1], sensor.lat, sensor.lng);
      if (distance < minDistance) {
        minDistance = distance;
        nearestSensor = sensor;
      }
    }

    if (nearestSensor) {
      setSelectedSensor(nearestSensor);
    }
  };

  useEffect(() => {
    const loadSensors = async () => {
      const sensorData = await fetchSensorData();
      setSensors(sensorData);
    };
    loadSensors();
    const interval = setInterval(loadSensors, 300000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-screen relative">
      <div className="w-1/3 bg-white p-4 shadow-md overflow-y-auto z-10">
        <h2 className="text-2xl font-bold mb-4">Sensor Locations</h2>
        
        <form onSubmit={handleSearch} className="mb-4">
          <input
            type="text"
            value={searchAddress}
            onChange={(e) => setSearchAddress(e.target.value)}
            placeholder="Enter an address"
            className="w-full p-2 border border-gray-300 rounded-md"
          />
          <button type="submit" className="mt-2 w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600">
            Search
          </button>
        </form>
        
        {sensors.map(sensor => (
          <div
            key={sensor.id}
            className="flex justify-between items-center p-3 mb-2 bg-gray-100 rounded-lg shadow cursor-pointer hover:bg-gray-200"
            onClick={() => handleSensorClick(sensor)}
            >
            <span className="text-lg font-medium">{sensor.name}</span>
            <span className={`px-3 py-1 text-white rounded`} style={{ backgroundColor: getPm25Color(sensor["pm2.5"]) }}>
              {sensor["pm2.5"]}
            </span>
          </div>
        ))}
      </div>

      <div className="w-2/3 relative">
      <MapContainer
        center={[38.9244, -76.9134]}
        zoom={13}
        className="h-full w-full"
        whenCreated={(mapInstance) => setMap(mapInstance)}
        >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {sensors.map(sensor => (
          <Marker
            key={sensor.id}
            position={[sensor.lat, sensor.lng]}
            icon={createIcon(sensor["pm2.5"], selectedSensor?.id === sensor.id)}
            eventHandlers={{
              click: () => setSelectedSensor(sensor),
            }}
          />
        ))}
        
        {selectedSensor && <FlyToSensor sensor={selectedSensor} />}
        {searchResult && <FlyToLocation location={searchResult} />}
      </MapContainer>
      </div>

      {selectedSensor && (
    <div
    className={`absolute top-20 right-10 p-4 shadow-2xl rounded-lg w-80 z-[1000] border border-gray-500 text-gray-900 ${
        (() => {
            if (selectedSensor["pm2.5"] <= 12) {
                return "bg-green-400";
            } else if (selectedSensor["pm2.5"] <= 35) {
                return "bg-yellow-400";
            } else if (selectedSensor["pm2.5"] <= 55) {
                return "bg-orange-400";
            } else {
                return "bg-red-500";
            }
        })()
    }`}
    style={{ pointerEvents: "auto", position: "fixed" }}
    >
    
      <button
        className="absolute top-2 right-2 text-gray-800 font-bold"
        onClick={() => setSelectedSensor(null)}
      >
        ✖
      </button>
      <h3 className="text-lg font-bold">On {new Date().toLocaleString("en-US")}</h3>
      <p className="text-sm text-gray-700">Real-time</p>
      <div className="mt-3 text-2xl text-black-700">
        <p>Sensor: <strong>{selectedSensor.name}</strong></p>
        <p>Sensor Index: <strong>{selectedSensor.id}</strong></p>

      </div>
      <div className="mt-2">
        <p className="text-xl font-semibold">PM2.5</p>
        <p className="text-xl font-bold">(US EPA) (µg/m³)</p>
      </div>
      
      <p className="text-5xl font-bold mt-2">{selectedSensor["pm2.5"]}</p>
    
      <p className="text-xs text-gray-700">0 - 40</p>
    
      <div className="mt-2 p-2 bg-gray-200 rounded-md">
        <p className="text-sm font-semibold">PM2.5 Averages</p>
        <div className="flex justify-between text-xs">
          <p>Now: {selectedSensor["pm2.5"]}</p>
          <p>10 Min: {selectedSensor["pm2.5_10minute"]}</p>
          <p>30 Min: {selectedSensor["pm2.5_30minute"]}</p>
          <p>1 Hour: {selectedSensor["pm2.5_60minute"]}</p>
        </div>
      </div>
      <div className="mt-2 p-2 bg-gray-100 rounded-md">
        <p className="text-sm font-semibold mb-1">Environmental Data</p>
        <p className="text-sm">Temperature: {selectedSensor.temperature} F</p>
        <p className="text-sm">Humidity: {selectedSensor.humidity} %</p>
        <p className="text-sm">Pressure: {selectedSensor.pressure} mb(millibars)</p>
      </div>
    </div>
      )}
  </div>
  );
};

export default MapComponent;