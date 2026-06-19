
  const apikey="a923f4b775a3dcb7a9dbac581f3a104c"
  var input=document.getElementById("txt")
  var s=document.getElementById("c")
  var desc=document.getElementById("desc")
  var temper=document.getElementById("temp")
  var img=document.getElementById("img")  
  var hum=document.getElementById("hum")
  var speed=document.getElementById("speed")

  function weather(city){

  const url=`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apikey}&units=metric`;
    temper.innerText=""
    hum.innerText=""
    speed.innerText=""
    desc.innerText = ""
    fetch(url)
    .then(response =>{
        if(!response.ok){
      throw new Error("City Not Found")
    }
    return response.json()
  })
    .then(data =>{
      
      temper.innerText=`Temperature ${data.main.temp} °C`
      hum.innerText=`Humidity ${data.main.humidity} %`
      speed.innerText=`Speed ${data.wind.speed}  m/s`
      desc.innerText = `${data.weather[0].description.toUpperCase()}`
    })
    .catch(err =>{
          alert(err.message)
    }) 
  }
  
  function start(){
  if(input.value===""){
    alert("Please Enter a City Name")
    return
  }
  else if(input.value){
      s.textContent=input.value.toUpperCase()+"🌟"
      
  }
    weather(input.value)
}
