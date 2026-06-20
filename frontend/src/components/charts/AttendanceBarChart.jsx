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
        data: [present]
      },

      {
        label: "Absent",
        data: [absent]
      }

    ]

  };

  const options = {

    responsive: true,

    plugins: {

      legend: {
        position: "top"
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