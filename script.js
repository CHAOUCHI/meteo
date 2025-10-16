console.log("Hello Météo")

// https://api.open-meteo.com/v1/forecast

// Plan d'action

// 1. Obtenir la latitude et la longitude
navigator.geolocation.getCurrentPosition(positon_obj=>{
    console.log(positon_obj);

    const lat = positon_obj.coords.latitude;
    const long = positon_obj.coords.longitude;
    // 2. Request (lat,long)
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m`).then(res=>res.json())
    .then(meteo_obj=>{
        console.log(meteo_obj); // !
        
        const temperature = meteo_obj.current.temperature_2m;
        
        // 3. Temperature = meteo.current.temperature_2m
        console.log(temperature);
        
        // 4. Afficher la Temperature
        const temperature_elem = document.querySelector(".temperature");
        console.log(temperature_elem)
        temperature_elem.innerText = temperature;
    })

})