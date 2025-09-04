import axios from "axios";

// API Key (Replace with your actual API Key)
const API_KEY = "9ADB5C6C-A9B0-11EF-A261-42010A80000F";

const PM_FIELDS = ["pm2.5", "pm2.5_10minute", "pm2.5_30minute", "pm2.5_60minute"];
let SENSOR_LIST = [];

export const fetchSensorList = async () => {
  const group_id = 2614;
  const url = `https://api.purpleair.com/v1/groups/${group_id}`;
  const headers = { "X-API-Key": API_KEY };

  try {
    const response = await axios.get(url, { headers });
    SENSOR_LIST = response.data.members.map(sensor => sensor.sensor_index);
    return SENSOR_LIST;
  } catch (error) {
    console.error("Error fetching sensor data:", error);
    return [];
  }
};

SENSOR_LIST = await fetchSensorList();

export const fetchSensorData = async () => {
  const url = `https://api.purpleair.com/v1/sensors?fields=sensor_index,name,latitude,longitude,${PM_FIELDS.join(",")}&show_only=${SENSOR_LIST.join(",")}`;
  const headers = { "X-API-Key": API_KEY };

  try {
    const response = await axios.get(url, { headers });
    return response.data.data
      .map(sensor => {
        const sensorData = {
          id: sensor[0],
          name: sensor[1],
          lat: sensor[2],
          lng: sensor[3],
        };
        PM_FIELDS.forEach((field, index) => {
          sensorData[field] = sensor[index + 4];
        });
        return sensorData;
      })
      .filter(sensor => {
        // Filter out sensors with any PM value > 500
        return PM_FIELDS.every(field => {
          const val = sensor[field];
          return typeof val === "number" && val <= 500;
        });
      });
  } catch (error) {
    console.error("Error fetching sensor data:", error);
    return [];
  }
};
