async function getRawWeatherData(searchBoxValue) {
    
  //use that location to display weather data for that location
  let weather = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchBoxValue}?unitGroup=us&key=R3AJLT7T524HFVNUKHYCZFDU2&contentType=json`);
  let response = await weather.json();
  let weatherDataClean = createWeatherData(response);
  displayWeatherData(weatherDataClean)
  console.log(response)

  
}