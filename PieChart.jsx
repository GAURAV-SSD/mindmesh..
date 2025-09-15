import { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { useSelector } from 'react-redux';

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart = () => {
  const [chartData, setChartData] = useState(null);
  const { user } = useSelector((state) => state.auth);

  const userId = user ? user.email || user._id : null; // use email as userId

  useEffect(() => {
    if (!userId) return;

    // Fetch PHQ-9 responses from localStorage
    const submissions = JSON.parse(localStorage.getItem("phq9_submissions")) || [];

    // Filter only current user's submissions
    const userSubmissions = submissions.filter(sub => sub.userId === userId);

    // Count severity levels
    const severityCounts = userSubmissions.reduce((acc, item) => {
      const score = item.responses.reduce((a, b) => a + b, 0); // total score
      let severity = "";

      if (score <= 4) severity = "Minimal depression";
      else if (score <= 9) severity = "Mild depression";
      else if (score <= 14) severity = "Moderate depression";
      else if (score <= 19) severity = "Moderately severe depression";
      else severity = "Severe depression";

      acc[severity] = (acc[severity] || 0) + 1;
      return acc;
    }, {});

    const labels = Object.keys(severityCounts);
    const values = Object.values(severityCounts);

    const backgroundColors = labels.map(severity => {
      switch (severity) {
        case "Minimal depression": return "#81C784"; // Light Green
        case "Mild depression": return "#FFEB3B"; // Yellow
        case "Moderate depression": return "#FF9800"; // Orange
        case "Moderately severe depression": return "#F44336"; // Red
        case "Severe depression": return "#D32F2F"; // Dark Red
        default: return "#B0BEC5"; // Grey
      }
    });

    setChartData({
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: backgroundColors,
          hoverBackgroundColor: backgroundColors
        }
      ]
    });

  }, [userId]);

  return (
    <div className='m-auto'>
      {chartData ? (
        <>
          <Pie data={chartData} />
          <h2 className='text-sky-400 mt-4 text-lg font-bold'>
            User Severity Pie Chart
          </h2>
        </>
      ) : (
        <p>Loading chart data...</p>
      )}
    </div>
  );
};

export default PieChart;
