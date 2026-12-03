const plants = './plants.json'
export const fetchplants = async ()=>{
    const  reponce = await fetch(plants)
    if(!reponce.ok){
        throw new Error(`reponce ${reponce.status}`)
    }
    return reponce.json()
}




export async function requestCityPositionAPI(city) {

    try {

        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`)

        if (!response.ok)
            throw new Error(`HTTP error! Status: ${response.status}`);

        const data = await response.json();
        return data.results[0];

    } catch(error) {
        console.log(error);
    }

}

export async function requestCityWeatherFromPosition(latitude, longitude) {

    try {

        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`)

        if (!response.ok)
            throw new Error(`HTTP error! Status: ${response.status}`);

        const data = await response.json();
        return data;

    } catch (error) {
        console.log(error);
    }

}

async function requestCityWeather() {

    const cityPosition = await requestCityPositionAPI("safi");
    const cityWeather = await requestCityWeatherFromPosition(cityPosition.latitude, cityPosition.longitude);
    
    return cityWeather;

}

console.log(await requestCityWeather())

