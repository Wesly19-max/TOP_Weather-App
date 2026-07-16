async function getRawWeatherData(searchBoxValue) {
    
  //use that location to display weather data for that location
  let weather = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchBoxValue}?unitGroup=us&key=R3AJLT7T524HFVNUKHYCZFDU2&contentType=json`);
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
}



//when search button is clicked, take the value of the input field and get raw weather data
let searchBtn = document.querySelector("button")
let searchBox = document.querySelector("#search-location")

searchBtn.addEventListener("click",(event) => {
  event.preventDefault();
  console.log(searchBox.value)
  getRawWeatherData(searchBox.value)
})