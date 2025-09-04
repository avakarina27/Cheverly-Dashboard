import React from "react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import { createCircleIcon } from "../utils/utils";

const MiniMap = ({ sensors }) => {
  return (
    <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
      <MapContainer center={[39.29, -76.61]} zoom={8} className="h-full w-full">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {sensors.map(sensor => (
          <Marker key={sensor.id} position={[sensor.lat, sensor.lng]} icon={createCircleIcon(sensor["pm2.5"])} />
        ))}
      </MapContainer>
    </div>
  );
};

export default MiniMap;

// Boundaries: Census, Zip, Legislative Boundaries