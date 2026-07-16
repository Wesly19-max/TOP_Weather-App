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