/* WEATHER API - PRODUCT PAGE */
//Fetches current weather data//

const currentWeather = 'https://api.open-meteo.com/v1/forecast?latitude=60.0031&longitude=10.6329&hourly=temperature_2m,precipitation,wind_direction_180m&current=temperature_2m,precipitation,wind_speed_10m,wind_direction_10m&wind_speed_unit=ms'

function getJson(url) {
    return fetch(url)
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
    });
}

const showTemprature = document.getElementById('temprature');
const showWind = document.getElementById('wind');
const showPrecipitation = document.getElementById ('precipitation');
const showWindDirection = document.getElementById ('wind-direction');
const showWeatherError = document.getElementById ('weather-error');
const showLoading = document.getElementById('loading');

getJson(currentWeather)

    // displays current weather data//
    .then(data => {showTemprature.textContent = data.current.temperature_2m +' '+ data.current_units.temperature_2m;
        showWind.textContent = data.current.wind_speed_10m +' '+ data.current_units.wind_speed_10m;
        showWindDirection.textContent = data.current.wind_direction_10m +' '+ data.current_units.wind_direction_10m;
        showPrecipitation.textContent = data.current.precipitation +' '+ data.current_units.precipitation;
    })

    //Displays and error message if weather data in unavailable//
    .catch(error => {console.error('Error', error);
        showWeatherError.textContent = 'Data for Weather is currently unavailable!';
    })

    //Removes the loading message when the request is completed//
    .finally(() => {showLoading.textContent = '';
    });
