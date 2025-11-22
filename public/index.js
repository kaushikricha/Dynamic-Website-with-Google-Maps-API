

let map;
function initMap() {
   map = new google.maps.Map(document.getElementById("mainMap"), {
    zoom: 8,
    center: {lat: 40.7128, lng: -74.0060}
   });


map.addListener("click", function(event) {
    const lat = event.latLng.lat();
    const lng = event.latLng.lng();

    document.getElementById("latitude").value = lat;
    document.getElementById("longitude").value = lng;

});

}

document.querySelector(".mybutton").addEventListener("click", async function () {
    const lat = document.getElementById("latitude").value;
    const lng = document.getElementById("longitude").value;

    try{
        //fetch grid info
        const pointResponse = await fetch(`https://api.weather.gov/points/${lat},${lng}`);
        const pointData = await pointResponse.json()
        console.log("Point data:", pointData);

        
        const office = pointData.properties.cwa;
        const gridX = pointData.properties.gridX;
        const gridY = pointData.properties.gridY;

        //Fetch forecast
        const forecastResponse = await fetch(`https://api.weather.gov/gridpoints/${office}/${gridX},${gridY}/forecast`);
        const forecastData = await forecastResponse.json();
        console.log("Forecast periods:", forecastData.properties.periods);

        const periods = forecastData.properties.periods;

        //Update coordinate section 
        document.getElementById("coordLatLng").textContent = `${lat}, ${lng}`;
        
        //Update summary section
        const summary = periods[0];
        document.getElementById("summaryLatLng").textContent =`${lat}, ${lng}`;
        document.getElementById("summaryOffice").textContent = office;
        document.getElementById("summaryGrid").textContent = `(${gridX},${gridY})`;
        document.getElementById("summaryCondition").textContent = summary.shortForecast;
        document.getElementById("summaryTemp").textContent = `${summary.temperature}°${summary.temperatureUnit}`;
        document.getElementById("summaryWind").textContent = `${summary.windSpeed} ${summary.windDirection}`;      


        //Update  forecastGrid
        const forecastGrid = document.getElementById("forecastGrid");
        forecastGrid.innerHTML = "";

        periods.forEach(period => {
            const card = document.createElement("div");
            card.classList.add("section", "forecast-period");

            card.innerHTML = `
                <h3>${period.name}</h3>
                <p><span class="label">Temperature: </span> ${period.temperature}°${period.temperatureUnit}
                <p><span class="label">Wind: </span> ${period.windSpeed} ${period.windDirection}</p>
                <p><span class="label">Forecast: </span> ${period.shortForecast}</p>
                `;
            
            forecastGrid.appendChild(card);
        });
    
        
    } catch (error) {   
        console.error("Error fetching weather:", error);
    };


});
