const weatherAPIKEY = "ea0378e7f67330404894c75f7812bb43"
let currentLat = null
let currentLon = null

// dom elements
const card = document.querySelector(".card")
const currentBtn = document.querySelector(".current")
const forecastBtn = document.querySelector(".forecast")

// disable buttons until location is ready
currentBtn.disabled = true
forecastBtn.disabled = true

// wrap getCurrentPosition in a Promise so we can await it
function getLocation() {
    return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject)
    })
}

// one fetch function, type switches the endpoint
async function fetchData(lat, lon, type = "current") {
    const base = "https://api.openweathermap.org/data/2.5"
    const endpoint = type === "forecast" ? "forecast" : "weather"
    const url = `${base}/${endpoint}?lat=${lat}&lon=${lon}&appid=${weatherAPIKEY}&units=metric`

    const response = await fetch(url)
    if(!response.ok) throw new Error(`API error: ${response.status}`)

    return await response.json()
}

// one get function, type decides what to render
async function getData(lat, lon, type = "current") {
    showLoading()
    try {
        const data = await fetchData(lat, lon, type)

        if(type === "forecast") {
            const daily = data.list.filter(item =>
                item.dt_txt.includes("12:00:00")
            )
            renderForecast(daily)
        } else {
            renderCurrent(data)
        }
    } catch(err) {
        showError(err.message)
    }
}

// init — awaits location before enabling anything
async function init() {
    showLoading()
    try {
        const position = await getLocation()
        currentLat = position.coords.latitude
        currentLon = position.coords.longitude

        // location ready — enable buttons
        currentBtn.disabled = false
        forecastBtn.disabled = false

        card.innerHTML = "<p>Location found. Choose current or forecast.</p>"
    } catch(err) {
        showError("Location denied. Please allow location access.")
    }
}

// render current weather
function renderCurrent(data) {
    card.innerHTML = `
        <div class="details">
            <h2>${data.name}, ${data.sys.country}</h2>
            <div>Temperature: ${data.main.temp}°C</div>
            <div>Feels like: ${data.main.feels_like}°C</div>
            <div>Weather: ${data.weather[0].main} — ${data.weather[0].description}</div>
            <div>Humidity: ${data.main.humidity}%</div>
            <div>Wind: ${data.wind.speed} m/s</div>
        </div>
    `
}

// render forecast
function renderForecast(daily) {
    card.innerHTML = ""
    daily.forEach(data => {
        card.innerHTML += `
            <div class="details">
                <div>Date: ${data.dt_txt.split(" ")[0]}</div>
                <div>Temp: ${data.main.temp}°C</div>
                <div>Weather: ${data.weather[0].main}</div>
                <div>Wind: ${data.wind.speed} m/s</div>
            </div>
        `
    })
}

function showLoading() {
    card.innerHTML = "<p>Loading...</p>"
}

function showError(message) {
    card.innerHTML = `<p style="color:red">${message}</p>`
}

// buttons
currentBtn.addEventListener("click", () => {
    getData(currentLat, currentLon, "current")
})

forecastBtn.addEventListener("click", () => {
    getData(currentLat, currentLon, "forecast")
})

init()