/*console.log("===jasonbasis===");
let book= {
    name: "ABCD",
    authour: arjun,
    price: [459],
};
let book1= {
    name: "heyyy",
    authour: sathya,
    price: [69],
};
let book2= {
    name: "",
    authour: arjun,
    price: [459],
};

let jsonstring= JSON.stringify(student);
console.log("json string",jsonstring);
let jsonobj= JSON.parse(jsonstring);
console.log("jason object",jsonobj);



let books=[
    {name: "ABCD", authour: "arjun", price: [459],},
    {name: "heyyy", authour: "sathya", price: [69],},
    {name: "xyz", authour: "arjun", price: [459],}, 
]
console.log("book title",books.map((b)=> b.name));
console.log("book authour",books.map((b)=> b.authour));
console.log("book price",books.map((b)=> b.price)); 


let books = [
    { name: "Book One", title: "The Dawn", author: "Alice Smith", price: 12.99 },
    { name: "Book Two", title: "Into the Wild", author: "John Doe", price: 15.50 },
    { name: "Book Three", title: "Mystery Night", author: "Jane Roe", price: 9.99 },
    { name: "Book Four", title: "Ocean Deep", author: "Chris Lee", price: 18.25 },
    { name: "Book Five", title: "Sky High", author: "Pat Kim", price: 11.75 },
    { name: "Book Six", title: "Desert Storm", author: "Sam Green", price: 14.00 },
    { name: "Book Seven", title: "Forest Whisper", author: "Dana White", price: 13.60 },
    { name: "Book Eight", title: "City Lights", author: "Alex Brown", price: 16.80 },
    { name: "Book Nine", title: "Mountain Echo", author: "Morgan Black", price: 10.50 },
    { name: "Book Ten", title: "River Flow", author: "Taylor Blue", price: 17.20 }
];

let booksJson = JSON.stringify(books);
console.log("Books JSON String:", booksJson);

let parsedBooks = JSON.parse(booksJson);
console.log("Parsed Books Array:", parsedBooks);

fetch('https://jsonplaceholder.typicode.com/posts') 
    .then(response => response.json())
    .then(data => {
        console.log("Fetched Data:", data);
    })
    .catch(error => {
        console.error("Error fetching data:", error);
    });
    

fetch("https://jsonplaceholder.typicode.com/users") 
    .then(response => response.json())
    .then(users => {
        let output = "<h2>User List</h2><ul>";
        users.forEach((user) => {
            output += `<li>${user.name} - ${user.email}</li>`;
        });
        output += "</ul>";
        document.body.innerHTML += output;
    });
        
const citycoords = {
    "bangolre": { lat: 12.97, lon: 77.59 },
    "chennai": { lat: 13.08, lon: 80.27 },
    "mumbai": { lat: 19.07, lon: 72.87 },
    "delhi": { lat: 28.70, lon: 77.10 },
    "kolkata": { lat: 22.57, lon: 88.36 }
};

document.getElementById("getweatherbtn").addEventListener("click"), function() {
    let city = document.getElementById("cityinput").value.toLowerCase()}

    if(!citycoords[city]) {
        doucument.getElementById("weather").innerHTML = "city not found";
    return;
}

let coords = citycoords[city];
let url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`;

fetch(url)
    .then(response => response.json())
    .then(data => 
        if (data.current_weather) {
            let weather = data.current_weather;
            document.getElementById("weather").innerHTML = `
                <h3>weather in ${city}</h3>
                <p>temperature: ${data.curent_weather.temperature}°C</p>
                <p>windspeed: ${data.current_weather.windspeed} km/h</p>
                <p>time: ${data.current_weather.time}</p>
            `;
    })else {
        document.getElementById("weather").innerHTML = "weather data not available";
    }
*/

 const cityCoords = {
      "bangalore": { lat: 12.97, lon: 77.59 },
      "delhi": { lat: 28.61, lon: 77.20 },
      "mumbai": { lat: 19.07, lon: 72.87 },
      "london": { lat: 51.51, lon: -0.13 },
      "new york": { lat: 40.71, lon: -74.01 }
    };

    document.getElementById("fetchBtn").addEventListener("click", () => {
      let city = document.getElementById("cityInput").value.toLowerCase();

      if (!cityCoords[city]) {
        document.getElementById("weather").innerHTML = "⚠️ City not in list!";
        return;
      }

      let coords = cityCoords[city];
      let url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`;

      fetch(url)
        .then(res => res.json())
        .then(data => {
          if (data.current_weather) {
            document.getElementById("weather").innerHTML = `
              <h3>Weather in ${city}</h3>
              <p>🌡 Temp: ${data.current_weather.temperature}°C</p>
              <p>💨 Wind: ${data.current_weather.windspeed} km/h</p>
              <p>⏱ Time: ${data.current_weather.time}</p>
            `;
          } else {
            document.getElementById("weather").innerHTML = "⚠️ No data available.";
          }
        })
        .catch(error => {
          console.error(error);
          document.getElementById("weather").innerHTML = "⚠️ Error fetching weather.";
        });
    });
