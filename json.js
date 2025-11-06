const sampleWeatherDataString = `{
  "location": {
    "city": "San Francisco",
    "country": "USA"
  },
  "current": {
    "temp": 68,
    "feels_like": 70,
    "humidity": 75,
    "conditions": "Sunny",
    "icon": "sun"
  },
  "daily": [
    { "day": "Today", "high": 72, "low": 58, "conditions": "Clear" },
    { "day": "Tomorrow", "high": 70, "low": 56, "conditions": "Partly cloudy" },
    { "day": "Friday", "high": 69, "low": 55, "conditions": "Rainy" }
  ]
}`;

const personal = JSON.parse(sampleWeatherDataString);
// console.log(personal);

// console.log(personal.location);
// console.log(personal.location.city);
// console.log(personal.daily[0].high);
// console.log(personal.daily[2].high);
// console.log(personal.current.temp);

const response = {
   success:true,
   message:"data recieved"
};

const str = JSON.stringify(response);
console.log(str);
