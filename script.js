const searchInput = document.getElementById("location-input");
const searchBtn = document.getElementById("search");

const locationEl = document.querySelector(".location");
const timeEl = document.querySelector(".time");
const dayEl = document.querySelector(".day");
const dateEl = document.querySelector(".date");

const tempEl = document.querySelector(".temperature");
const conditionEl = document.querySelector(".condition");
const iconEl = document.querySelector(".icon img");

const mainEl = document.querySelector("main");

const API_KEY = "c08f016623924968a8443458260302";

searchBtn.addEventListener("click", () => {
  const city = searchInput.value.trim();
  if (!city) {
    alert("Please enter a location");
    return;
  }

  fetchWeather(city);
  searchInput.value = "";
});

function fetchWeather(city) {
  fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`)
    .then(res => res.json())
    .then(data => {
      /* LOCATION */
      locationEl.textContent = data.location.name;

      /* TEMPERATURE */
      tempEl.innerHTML = `${data.current.temp_c}&deg;C`;

      /* CONDITION + ICON */
      const conditionText = data.current.condition.text.toLowerCase();
      conditionEl.textContent = data.current.condition.text;
      iconEl.src = data.current.condition.icon;

      /* TIME & DATE */
      const localTime = new Date(data.location.localtime);

      timeEl.textContent = localTime.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      });

      dayEl.textContent = localTime
        .toLocaleDateString("en-US", { weekday: "long" })
        .toUpperCase();

      dateEl.textContent = localTime.toLocaleDateString();

      /* 🌦️ WEATHER BACKGROUND LOGIC */
      mainEl.className = ""; // reset

      if (
        conditionText.includes("rain") ||
        conditionText.includes("drizzle") ||
        conditionText.includes("thunder")
      ) {
        mainEl.classList.add("rainy");
      } else if (
        conditionText.includes("cloud") ||
        conditionText.includes("overcast") ||
        conditionText.includes("mist") ||
        conditionText.includes("fog")
      ) {
        mainEl.classList.add("cloudy");
      }
      // else → sunny (default, no class needed)
    })
    .catch(() => {
      alert("Location not found");
    });
}
