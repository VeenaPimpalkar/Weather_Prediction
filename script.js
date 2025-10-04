function setWeatherBackground(condition) {
  const animationContainer = document.getElementById("weather-animation");
  animationContainer.innerHTML = ""; // Clear old animation

  let animationFile = "";

  if (condition.includes("cloud")) {
    animationFile = "https://assets10.lottiefiles.com/packages/lf20_jmBauI.json"; // clouds
  } else if (condition.includes("rain")) {
    animationFile = "https://assets2.lottiefiles.com/packages/lf20_jmBauI.json"; // rain
  } else if (condition.includes("clear")) {
    animationFile = "https://assets2.lottiefiles.com/packages/lf20_HpFqiS.json"; // sunny
  } else if (condition.includes("snow")) {
    animationFile = "https://assets7.lottiefiles.com/packages/lf20_pTz4Jk.json"; // snow
  } else {
    animationFile = "https://assets2.lottiefiles.com/packages/lf20_jmBauI.json"; // default
  }

  lottie.loadAnimation({
    container: animationContainer,
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: animationFile,
  });
}

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "388ea5eac98dd96f69765a0a4f72f35f";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();

    document.getElementById("weatherResult").style.display = "block";
    document.getElementById("cityName").innerText = `📍 ${data.name}, ${data.sys.country}`;
    document.getElementById("temperature").innerText = `🌡 Temperature: ${data.main.temp}°C`;
    document.getElementById("description").innerText = `☁ Condition: ${data.weather[0].description}`;
    document.getElementById("humidity").innerText = `💧 Humidity: ${data.main.humidity}%`;

    setWeatherBackground(data.weather[0].main.toLowerCase());
  } catch (error) {
    alert("Could not find weather data!");
  }
}
