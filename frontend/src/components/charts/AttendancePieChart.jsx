import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function AttendancePieChart({
  present,
  absent
}) {

  const data = {
    labels: ["Present", "Absent"],
    datasets: [
      {
        data: [present, absent],
        backgroundColor: [
          "#22c55e",
          "#ef4444"
        ],
        borderColor: "#ffffff",
        borderWidth: 3,
        hoverOffset: 8
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "55%",
    plugins: {
      legend: {
        position: "bottom",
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
        cornerRadius: 10,
        displayColors: false,
        callbacks: {
          label: function (context) {
            const total = present + absent;
            const percent = total > 0
              ? Math.round((context.parsed / total) * 100)
              : 0;
            return `${context.label}: ${context.parsed} (${percent}%)`;
          }
        }
      }
    }
  };

  return <Pie
    data={data}
    options={options}
  />;
}

export default AttendancePieChart;
