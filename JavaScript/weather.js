/* WEATHER - PRODUCT */

const currentWeather = 'https://api.open-meteo.com/v1/forecast?latitude=60.0031&longitude=10.6329&hourly=temperature_2m,precipitation,wind_direction_180m&current=temperature_2m,precipitation,wind_speed_10m,wind_direction_10m&wind_speed_unit=ms'

function getJson(url) {
    return fetch(url).then(response => {
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
    });
}

getJson(currentWeather)
    .then(data => {showTemprature.textContent = data.current.temperature_2m;
        showWind.textContent = data.current.wind_speed_10m;
        showPrecipitation.textContent = data.current.precipitation;
    })
    .catch(error => console.error('Error', error));

const showTemprature = document.getElementById('temprature');
const showWind = document.getElementById('wind');
const showPrecipitation = document.getElementById ('precipitation');


// function showValue() {
//     showTemprature.textContent=('show')
// }
// function showValue() {
//     showWind.classList.add('show')
// }
// function showValue () {
//     showPrecipitation.classList.add('show')
// }