function updateGreeting() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  let greeting;
  if (hours < 12) {
    greeting = "Good Morning ☀️";
  } else if (hours < 18) {
    greeting = "Good Afternoon 🌤️";
  } else {
    greeting = "Good Evening 🌙";
  }

  document.getElementById("greeting").textContent = greeting;
  document.getElementById("time").textContent =
    `${hours}:${minutes}:${seconds}`;
}

// Run once immediately
updateGreeting();

// Update every second
setInterval(updateGreeting, 1000);
