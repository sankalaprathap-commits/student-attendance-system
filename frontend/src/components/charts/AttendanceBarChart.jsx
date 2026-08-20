import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function AttendanceBarChart({
  present,
  absent
}) {

  const data = {
    labels: ["Attendance"],
    datasets: [
      {
        label: "Present",
        data: [present],
        backgroundColor: "#22c55e",
        borderRadius: 10,
        barPercentage: 0.5
      },
      {
        label: "Absent",
        data: [absent],
        backgroundColor: "#ef4444",
        borderRadius: 10,
        barPercentage: 0.5
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
          padding: 18,
          font: {
            family: "'Poppins', sans-serif",
            size: 13,
            weight: 600
          },
          color: "#475569"
        }
      },
      tooltip: {
        backgroundColor: "#0f172a",
        titleFont: { family: "'Poppins', sans-serif", weight: 600 },
        bodyFont: { family: "'Poppins', sans-serif" },
        padding: 12,
        cornerRadius: 10
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: { family: "'Poppins', sans-serif", size: 13 },
          color: "#64748b"
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "#eef2f7"
        },
        ticks: {
          stepSize: 1,
          font: { family: "'Poppins', sans-serif", size: 12 },
          color: "#94a3b8"
        }
      }
    }
  };

  return (
    <Bar
      data={data}
      options={options}
    />
  );
}

export default AttendanceBarChart;
