async function getRawWeatherData(searchBoxValue,unit) {
    
  //use that location to display weather data for that location
  let weather = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchBoxValue}?unitGroup=${unit}&key=R3AJLT7T524HFVNUKHYCZFDU2&contentType=json`);
  let response = await weather.json();
  let weatherDataClean = createWeatherData(response);
  displayWeatherData(weatherDataClean)
  console.log(response)

  
}

function createWeatherData(weatherJsonData) {
  //return an object with only needed  weather data info
  return {
    address:weatherJsonData.resolvedAddress,
    date:weatherJsonData.days[0].datetime,
    description:weatherJsonData.days[0].description,
    temperature:weatherJsonData.days[0].temp,
    windspeed:weatherJsonData.days[0].windspeed,
    humidity:weatherJsonData.days[0].humidity
  }
}

function displayWeatherData(weatherDataClean) {
  console.log(weatherDataClean)
  //initialize dom node elements
  const addressElement = document.querySelector(".address");
  const dateElement = document.querySelector(".date");
  const descriptionElement = document.querySelector(".description");
  const tempElement = document.querySelector(".temperature")
  const windspeedElement = document.querySelector(".windspeed")
  const humidityElement = document.querySelector(".humidity")
  //remove dom node elements
  addressElement.textContent = "";
  dateElement.textContent = ""
  descriptionElement.textContent = ""
  tempElement.textContent = ""
  windspeedElement.textContent = ""
  humidityElement.textContent = ""
  //replace dom node element content with weather data
  addressElement.textContent = weatherDataClean.address;
  dateElement.textContent = weatherDataClean.date;
  descriptionElement.textContent = weatherDataClean.description;

  if (document.querySelector("span.active-unit").textContent == '°C') {
    tempElement.textContent =`${weatherDataClean.temperature} °C `;
    windspeedElement.textContent = `${weatherDataClean.windspeed} km/h`;
  }else {
    tempElement.textContent =`${weatherDataClean.temperature} °F `;
    windspeedElement.textContent = `${weatherDataClean.windspeed} mph`;
  }
  
  humidityElement.textContent = `${weatherDataClean.humidity} %`;
}



//when search button is clicked, take the value of the input field and get raw weather data
let searchBtn = document.querySelector("button")
let searchBox = document.querySelector("#search-location")
let toggleUnitBtn = document.querySelector(".toggle-unit-btn")
let activeUnit =document.querySelector("span.active-unit")
let nonActiveUnit = document.querySelector("span.non-active-unit")
console.log(activeUnit)

searchBtn.addEventListener("click",(event) => {
  event.preventDefault();
  console.log(searchBox.value)
  //get new data based on active unit
  if (document.querySelector("span.active-unit").textContent == '°C') {
    getRawWeatherData(searchBox.value, "metric")
  }else {
    getRawWeatherData(searchBox.value, "us")
  }
})

//when toggle unit button is clicked, the button bolds the other unit's text and fetches data back in that specific unit version
//after fetching data, it displays new weather data on webpage
toggleUnitBtn.addEventListener("click",() => {
  activeUnit =document.querySelector("span.active-unit")
  nonActiveUnit = document.querySelector("span.non-active-unit")

  //remove class active-unit to active unit and change class to non-active-unit
  activeUnit.classList.remove("active-unit")
  activeUnit.classList.add("non-active-unit")
  
  //add class active-unit to nonActiveUnit
  nonActiveUnit.classList.remove("non-active-unit")
  nonActiveUnit.classList.add("active-unit")
  console.log(activeUnit)
  console.log(nonActiveUnit)
  console.log(activeUnit.textContent)
  //get new data based on active unit
  if (document.querySelector("span.active-unit").textContent == '°C') {
    getRawWeatherData(searchBox.value, "metric")
  }else {
    getRawWeatherData(searchBox.value, "us")
  }
  
})