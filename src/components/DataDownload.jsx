import React, { useState, useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import Papa from "papaparse";
import { Line } from "react-chartjs-2";
import { format, eachDayOfInterval, eachMonthOfInterval } from "date-fns";
import "chart.js/auto";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  TimeScale,
  CategoryScale,
  Tooltip,
  Legend,
} from "chart.js";
import "chartjs-adapter-date-fns";
import { fetchSensorData } from "../utils/api";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  TimeScale,
  CategoryScale,
  Tooltip,
  Legend
);

const GCS_BUCKET = {
  daily: "purpleair-daily-data",
  hourly: "purpleair-hourly-data",
};

const DataDownload = () => {
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const [data, setData] = useState([]);
  const [csvUrl, setCsvUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sensors, setSensors] = useState([]);
  const frequency = watch("frequency", "daily");

  useEffect(() => {
    const loadSensors = async () => {
      try {
        const sensorData = await fetchSensorData();
        setSensors(sensorData);
      } catch (err) {
        setError("Failed to load sensor locations");
      }
    };
    loadSensors();
  }, []);

  const onSubmit = async (formData) => {
    try {
      setLoading(true);
      setError(null);
      setData([]);
      
      const { startDate, endDate, sensorId, frequency } = formData;
      const start = new Date(startDate);
      const end = new Date(endDate);
      const bucket = GCS_BUCKET[frequency];
      
      if (end < start) {
        throw new Error("End date must be after start date");
      }

      const fetchAndParse = async (url) => {
        const res = await fetch(url);
        if (!res.ok) return [];

        const text = await res.text();
        const parsed = Papa.parse(text, { 
          header: true, 
          skipEmptyLines: true,
          dynamicTyping: true 
        }).data;

        return parsed.filter(row => {
          const ts = new Date(row.time_stamp);
          return (
            ts >= start && 
            ts <= end &&
            row["pm2.5_corr"] !== null &&
            row["pm2.5_corr"] !== undefined
          );
        }).map(row => ({ ...row })); // preserve all fields
      };

      const urls = frequency === "daily"
        ? eachMonthOfInterval({ start, end }).map(month => {
            const year = format(month, "yyyy");
            const mm = format(month, "MM");
            return `https://storage.googleapis.com/${bucket}/${sensorId}/${year}/${mm}/daily_data_${year}_${mm}.csv`;
          })
        : eachDayOfInterval({ start, end }).map(day => {
            const year = format(day, "yyyy");
            const mm = format(day, "MM");
            const dd = format(day, "dd");
            return `https://storage.googleapis.com/${bucket}/${sensorId}/${year}/${mm}/hourly_data_${year}_${mm}_${dd}.csv`;
          });

      const results = await Promise.all(
        urls.map(url => fetchAndParse(url).catch(err => {
          console.warn("Failed to fetch:", url, err);
          return [];
        }))
      );

      const sortedData = results
        .flat()
        .sort((a, b) => new Date(a.time_stamp) - new Date(b.time_stamp));

      if (sortedData.length === 0) {
        throw new Error("No data found for the specified parameters");
      }

      setData(sortedData);

      const csv = Papa.unparse(sortedData);
      const blob = new Blob([csv], { type: "text/csv" });
      setCsvUrl(URL.createObjectURL(blob));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const chartData = useMemo(() => ({
    datasets: [{
      label: "PM2.5 Corrected",
      data: data.map(d => ({
        x: new Date(d.time_stamp),
        y: d["pm2.5_corr"]
      })),
      borderColor: "#3b82f6",
      fill: false,
      tension: 0.1,
    }],
  }), [data]);

  const chartOptions = useMemo(() => ({
    scales: {
      x: {
        type: "time",
        time: {
          unit: frequency === "daily" ? "day" : "hour",
          displayFormats: {
            day: "yyyy-MM-dd",
            hour: "yyyy-MM-dd HH:mm"
          }
        },
        title: {
          display: true,
          text: "Time"
        }
      },
      y: {
        title: {
          display: true,
          text: "PM2.5 (µg/m³)"
        }
      }
    },
    plugins: {
      tooltip: {
        mode: "index",
        intersect: false,
        callbacks: {
          title: (tooltipItems) => {
            return format(
              new Date(tooltipItems[0].parsed.x),
              frequency === "daily" ? "yyyy-MM-dd" : "yyyy-MM-dd HH:mm"
            );
          }
        }
      }
    },
    maintainAspectRatio: false
  }), [frequency]);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-center mb-6">PurpleAir Sensor Data Download</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <input
              {...register("startDate", { required: "Start date is required" })}
              type="date"
              className={`p-2 border w-full ${errors.startDate ? "border-red-500" : ""}`}
            />
            {errors.startDate && <p className="text-red-500 text-sm">{errors.startDate.message}</p>}
          </div>
          <div>
            <input
              {...register("endDate", { required: "End date is required" })}
              type="date"
              className={`p-2 border w-full ${errors.endDate ? "border-red-500" : ""}`}
            />
            {errors.endDate && <p className="text-red-500 text-sm">{errors.endDate.message}</p>}
          </div>
        </div>
        <div>
          <select
            {...register("sensorId", { required: "Please select a sensor location" })}
            className={`p-2 border w-full ${errors.sensorId ? "border-red-500" : ""}`}
          >
            <option value="">Select a Sensor Location</option>
            {sensors.map(sensor => (
              <option key={sensor.id} value={sensor.id}>
                {sensor.name}
              </option>
            ))}
          </select>
          {errors.sensorId && <p className="text-red-500 text-sm">{errors.sensorId.message}</p>}
        </div>
        <select {...register("frequency")} className="p-2 border w-full">
          <option value="daily">Daily</option>
          <option value="hourly">Hourly</option>
        </select>
        <button 
          type="submit" 
          disabled={loading || sensors.length === 0}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:bg-gray-400"
        >
          {loading ? "Fetching..." : "Fetch Data"}
        </button>
      </form>

      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      {loading && <p className="text-center">Loading data from Google Cloud Storage...</p>}

      {!loading && data.length > 0 && (
        <div className="space-y-6">
          <div className="h-96">
            <Line data={chartData} options={chartOptions} />
          </div>

          <div className="overflow-x-auto max-h-96">
            <table className="w-full border text-sm">
              <thead className="bg-gray-200 sticky top-0">
                <tr>
                  {Object.keys(data[0]).map(key => (
                    <th key={key} className="p-2 border">{key}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((row, i) => (
                  <tr key={i}>
                    {Object.values(row).map((val, j) => (
                      <td key={j} className="p-2 border">{typeof val === "number" ? val.toFixed(2) : val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <a
            href={csvUrl}
            download={`sensor_data_${format(new Date(), "yyyyMMdd_HHmmss")}.csv`}
            className="block w-full text-center bg-green-500 text-white py-2 rounded hover:bg-green-600"
          >
            Download CSV
          </a>
        </div>
      )}
    </div>
  );
};

export default DataDownload;
