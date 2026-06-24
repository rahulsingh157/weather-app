console.log("kya haal chal");
const API_KEY = "b94255fb02fae24486cd28c992066ba0";
async function showWeather() {
    // let latitude = 15.3333;
    // let longitute = 74.0833;
    const city="goa";
    const response = await fetch('https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}');

    const data = await response.json();
    console.log("weather data: ->" , data);
    
    let newPara = document.createElement('p');
    newPara.textContent = '${data?.main?.temp.toFixed(2)} '
}

async function fetchWeatherAPI() {
    let lat = 26.5024;
    let lon = 83.7791;

    const result = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=b94255fb02fae24486cd28c992066ba0`);

    const data = await result.json();
    console.log(data);
}


function switchTab(clickedTab){

    apiErrorContainer.classList.remove("active");

    if(clickedTab !== currentTab){
        currentTab.classList.remove("current-tab");
        currentTab = clickedTab;
        currentTab.classList.add("current-tab");

        if(!searchForm.classList.contains("active")){
            userInfoContainer.classList.remove("active");
            grantAccessContainer.classList.remove("active");
            searchForm.classList.add("active");

        }
        else{
            searchForm.classList.remove("active");
            userInfoContainer.classList.remove("active");
            getFromSessionStorage();
        }
    }
}

function getLocation(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(showPosition);

    }
    else{
        console.log("No geoLocation Support");
    }

}

function showPosition(position){
    let Lat = position.coords.latitude;
    let longi = position.coords.longitude;

    console.log(Lat);
    console.log(longi);
}