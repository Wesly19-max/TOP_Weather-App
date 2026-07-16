async function getRawWeatherData(searchBoxValue,unit) {
  try {
    //use that location to display weather data for that location
    let weather = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchBoxValue}?unitGroup=${unit}&key=R3AJLT7T524HFVNUKHYCZFDU2&contentType=json`);
    let response = await weather.json();
    let weatherDataClean = createWeatherData(response);
    displayWeatherData(weatherDataClean)
    console.log(response)

  }catch(error) {
    

    //remove weather data dom node elements
      //initialize dom node elements
    document.querySelector(".weather-data").textContent = ''
    //add text for error div element
    document.querySelector(".error-div").textContent = "Error fetching the weather data"
  }
  
  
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

  //refresh data first
  document.querySelector('.error-div').textContent = '';
  document.querySelector('.weather-data').textContent = '';
  //initialize dom node elements
  const addressElement = document.createElement("h2");
  addressElement.classList.add('address')
  const dateElement = document.createElement('h3')
  dateElement.classList.add('date')
  const descriptionElement = document.createElement('h4')
  descriptionElement.classList.add('description')
  const tempElement= document.createElement('h2')
  tempElement.classList.add('temperature')
  const tempWordElement = document.createElement('h4')
  tempWordElement.classList.add('temperature-word')
  const windspeedElement = document.createElement('h2')
  windspeedElement.classList.add('windspeed')
  const windSpeedWordElement= document.createElement('h4')
  windSpeedWordElement.classList.add('windspeed-word')
  const humidityElement = document.createElement('h2')
  humidityElement.classList.add('humidity')
  const humidityWordElement = document.createElement('h4')
  humidityWordElement.classList.add('humidity-word')

  const weatherDataCard1 = document.createElement('div')
  weatherDataCard1.classList.add('weather-data-card')
  const weatherDataCard2 = document.createElement('div')
  weatherDataCard2.classList.add('weather-data-card')
  const weatherDataCard3 = document.createElement('div')
  weatherDataCard3.classList.add('weather-data-card')

  //append 2 h elements to weather-data-card
  weatherDataCard1.appendChild(tempElement)
  weatherDataCard1.appendChild(tempWordElement)
  weatherDataCard2.appendChild(windspeedElement)
  weatherDataCard2.appendChild(windSpeedWordElement)
  weatherDataCard3.appendChild(humidityElement)
  weatherDataCard3.appendChild(humidityWordElement)


  //append dom elements to weather-data-div
  document.querySelector(".weather-data").appendChild(addressElement);
  document.querySelector(".weather-data").appendChild(dateElement);
  document.querySelector(".weather-data").appendChild(descriptionElement);
  document.querySelector(".weather-data").appendChild(weatherDataCard1);
  document.querySelector(".weather-data").appendChild(weatherDataCard2);
  document.querySelector(".weather-data").appendChild(weatherDataCard3);

  //remove dom node elements
  addressElement.textContent = "";
  dateElement.textContent = ""
  descriptionElement.textContent = ""
  tempElement.textContent = ""
  windspeedElement.textContent = ""
  humidityElement.textContent = ""
  tempWordElement.textContent = ""
  windSpeedWordElement.textContent = ""
  humidityWordElement.textContent = ""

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

  tempWordElement.textContent = "temperature"
  windSpeedWordElement.textContent = "windspeed"
  humidityWordElement.textContent = "humidity"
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