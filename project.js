// get all elements
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const pickupInput = document.getElementById("pickup");
const destinationInput = document.getElementById("destination");
const distanceInput = document.getElementById("distance");
const message = document.getElementById("message");
const historyList = document.getElementById("history");
const bookBtn = document.getElementById("bookBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");


let rides = JSON.parse(localStorage.getItem("rides")) || [];


window.onload = displayRides;


bookBtn.addEventListener("click", bookRide);
clearHistoryBtn.addEventListener("click", clearHistory);

function bookRide() {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const pickup = pickupInput.value.trim();
  const destination = destinationInput.value.trim();
  const distance = Number(distanceInput.value);

  if (!name || !email || !pickup || !destination || distance <= 0) {
    message.textContent = "Please enter valid information.";
    message.className = "error";
    return;
  }

  const pricePerKm = 2;
  const fare = distance * pricePerKm;

  const ride = { name, email, pickup, destination, distance, fare };

  rides.push(ride);
  localStorage.setItem("rides", JSON.stringify(rides));

  displayRides();
  message.textContent = `Ride booked! Fare: $${fare}`;
  message.className = "success";

  clearInputs();
}


function displayRides() {
  historyList.innerHTML = "";

  rides.forEach((ride, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${ride.name} | ${ride.pickup} → ${ride.destination} | ${ride.distance}km | $${ride.fare}`;
    historyList.appendChild(li);
  });
}


function clearInputs() {
  nameInput.value = "";
  emailInput.value = "";
  pickupInput.value = "";
  destinationInput.value = "";
  distanceInput.value = "";
}


function clearHistory() {
  if (confirm("Are you sure you want to clear all ride history?")) {
    localStorage.removeItem("rides");
    rides = [];
    displayRides();
    message.textContent = "Ride history cleared.";
    message.className = "success";
  }
}
