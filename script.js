

const api = "053d7fb598847cc83c2cfdd7a49591d9";
const weatherForm = document.querySelector(".weatherform");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");


weatherForm.addEventListener("submit", async event => {
   
    event.preventDefault();

    const city = cityInput.value;

    if(city) {

        try {
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        }
        catch (error) {
            console.log(error);
            displayError(error);
        }
    } else {
        displayError("Please enter a city");
    }
});

async function getWeatherData(city) {
    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api}`;

    const response = await fetch(apiURL);

    if (!response.ok) {
        throw new Error("Could not fetch weather data");
    }

    return await response.json();

}


function displayWeatherInfo(data) {
    const { name: city, 
            main: {temp, humidity},
            weather : [{description, id}]} = data;
    
    card.textContent = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humiDisplay = document.createElement("p");
    const desDisplay = document.createElement("p");

    cityDisplay.textContent = city;
    cityDisplay.classList.add("cityDisplay");

    tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°F`
    tempDisplay.classList.add("tempDisplay");

    humiDisplay.textContent = `Humidity: ${humidity}%`;
    humiDisplay.classList.add("humiDisplay");
    desDisplay.textContent = description;
    desDisplay.classList.add("desDisplay");

    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humiDisplay);
    card.appendChild(desDisplay);

}


function displayError(message){
   const errorDisplay = document.createElement("p");
   errorDisplay.textContent = message;
   errorDisplay.classList.add("errorDisplay");
   
   card.textContent = ""
   card.style.display = "flex"
   card.appendChild(errorDisplay);
}