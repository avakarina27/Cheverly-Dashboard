import L from "leaflet";

export const getPm25Color = (value) => {
    if (value <= 12) return "#2ecc71"; // Green - Good
    if (value <= 35) return "#f1c40f"; // Yellow - Moderate
    if (value <= 55) return "#e67e22"; // Orange - Unhealthy for Sensitive Groups
    return "#e74c3c"; // Red - Unhealthy
  };
  
  export const createCircleIcon = (pm25) => {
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
  