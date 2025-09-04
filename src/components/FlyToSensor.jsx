import { useEffect } from "react";
import { useMap } from "react-leaflet";

const FlyToSensor = ({ sensor }) => {
  const map = useMap();
  useEffect(() => {
    if (sensor) {
      map.flyTo([sensor.lat, sensor.lng], 15, { animate: true, duration: 1.5 });
    }
  }, [sensor, map]);
  return null;
};

export default FlyToSensor;
