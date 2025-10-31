let dailyGoal = 0;
let dailyTotal = 0;
let weeklyData = [0, 0, 0, 0, 0, 0, 0];
let currentDay = new Date().getDay();

const goalInput = document.getElementById("goalInput");
const setGoalBtn = document.getElementById("setGoalBtn");
const waterInput = document.getElementById("waterInput");
const addWaterBtn = document.getElementById("addWaterBtn");
const goalDisplay = document.getElementById("goalDisplay");
const progressDisplay = document.getElementById("progressDisplay");
const progressFill = document.getElementById("progressFill");

setGoalBtn.addEventListener("click", () => {
  dailyGoal = parseInt(goalInput.value) || 0;
  goalDisplay.textContent = `Goal: ${dailyGoal} ml`;
});

addWaterBtn.addEventListener("click", () => {
  const intake = parseInt(waterInput.value);
  if (isNaN(intake) || intake <= 0) return alert("Please enter a valid amount!");
  dailyTotal += intake;
  progressDisplay.textContent = `Today's Total: ${dailyTotal} ml`;
  updateProgressBar();
  updateWeeklyChart();
  waterInput.value = "";
});

function updateProgressBar() {
  const percent = dailyGoal ? Math.min((dailyTotal / dailyGoal) * 100, 100) : 0;
  progressFill.style.width = percent + "%";
}

const ctx = document.getElementById("weeklyChart").getContext("2d");
const weeklyChart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [{
      label: "Water Intake (ml)",
      data: weeklyData,
      backgroundColor: "#00b4d8"
    }]
  },
  options: {
    scales: {
      y: { beginAtZero: true }
    }
  }
});

function updateWeeklyChart() {
  weeklyData[currentDay] = dailyTotal;
  weeklyChart.data.datasets[0].data = weeklyData;
  weeklyChart.update();
}
