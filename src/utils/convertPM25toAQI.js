export const convertPM25toAQI = (pm25) => {
    const breakpoints = [
      { pmLow: 0.0, pmHigh: 12.0, aqiLow: 0, aqiHigh: 50 },
      { pmLow: 12.1, pmHigh: 35.4, aqiLow: 51, aqiHigh: 100 },
      { pmLow: 35.5, pmHigh: 55.4, aqiLow: 101, aqiHigh: 150 },
      { pmLow: 55.5, pmHigh: 150.4, aqiLow: 151, aqiHigh: 200 },
      { pmLow: 150.5, pmHigh: 250.4, aqiLow: 201, aqiHigh: 300 },
      { pmLow: 250.5, pmHigh: 500.4, aqiLow: 301, aqiHigh: 500 },
    ];
  
    for (let i = 0; i < breakpoints.length; i++) {
      const { pmLow, pmHigh, aqiLow, aqiHigh } = breakpoints[i];
  
      if (pm25 >= pmLow && pm25 <= pmHigh) {
        return Math.round(((aqiHigh - aqiLow) / (pmHigh - pmLow)) * (pm25 - pmLow) + aqiLow);
      }
    }
  
    // If PM2.5 is above 500, set max AQI
    return 500;
  };
  