const plants = './plants.json'
export const fetchplants = async ()=>{
    const  reponce = await fetch(plants)
    if(!reponce.ok){
        throw new Error(`reponce ${reponce.status}`)
    }
    return reponce.json()
}




export const fetchMeteoVille = async (ville) => {  
    const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${(ville)}&count=1&language=fr&format=json`
    )
    if (!geoRes.ok) {
        throw new Error(`geo ${geoRes.status}`)
    }
    const geoData = await geoRes.json()
    if (!geoData.results || geoData.results.length === 0) {
        throw new Error('Ville introuvable')
    }

    //const { latitude, longitude, name } = geoData.results[0]
    const latitude = geoData.results[0].latitude
    const longitude = geoData.results[0].longitude
    const name = geoData.results[0].name    

    const meteoRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m&timezone=auto`
    )
    if (!meteoRes.ok) {
        throw new Error(`meteo ${meteoRes.status}`)
    }
    const meteoData = await meteoRes.json()
    return {
        ville: name,
        temperature: meteoData.current.temperature_2m + 'Â°C',
        vent: meteoData.current.wind_speed_10m + ' km/h',
        precipitations: meteoData.current.precipitation + ' mm',
        time: meteoData.current.time
    }
}

