import React from "react";
import { Marker } from "react-leaflet";
import { createCircleIcon } from "../utils/utils";

const SensorMarkers = ({ sensors, onSensorSelect }) => {
  return (
    <>
      {sensors.map((sensor) => (
        <Marker
          key={sensor.id}
          position={[sensor.lat, sensor.lng]}
          icon={createCircleIcon(sensor["pm2.5"])}
          eventHandlers={{ click: () => onSensorSelect(sensor) }}
        />
      ))}
    </>
  );
};

export default SensorMarkers;
