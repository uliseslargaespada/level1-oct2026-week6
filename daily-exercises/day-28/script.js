// The part of the search bar is day 29
// The part without it is day 28

// Create three fictional { title, topic, minutes } objects.
const typesOfVariables = ["String", 1234, false];

// How we get an element of an array
typesOfVariables[2];

// Key-value pairs
const person = {
  firstName: "Ulises",
  lastName: "Longsword",
  age: 105,
  canVote: true,
  greetings: function() {
    return("Hello from Function");
  } 
};

// Get the values of an object
person.lastName;

const activities = [
  { title: "Reading circle", topic: "Stories", minutes: 45 },
  { title: "Drawing studio", topic: "Art", minutes: 60 },
  { title: "Garden club", topic: "Nature", minutes: 30 },
  { title: "Cooking class", topic: "Food", minutes: 50 },
  { title: "Music lessons", topic: "Music", minutes: 40 },
  { title: "Yoga session", topic: "Fitness", minutes: 35 },
  { title: "Photography club", topic: "Art", minutes: 55 },
  { title: "Chess club", topic: "Games", minutes: 45 }
];

// Select the result list and count/status elements.
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const activityList = document.querySelector("#activity-list");
const resultStatus = document.querySelector("#result-status");

// Function to find values inside the array of objects
function findActivities(items, query) {
  // Whenever we ask the users for anything, we need to clean the data
  const normalizedQuery = query.trim().toLowerCase();
  const matches = [];

  for (const activity of items) {
    if (activity.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(activity);
    }
  }

  return matches;
}

// Define renderActivities(items), clearing rows before the loop.
// Create safe DOM rows with all three properties and an accurate count.
function renderActivities(items) {
  activityList.replaceChildren();
  
  for(const activity of items) {
    const listItem = document.createElement("li");
    listItem.textContent = activity.title + " - " + activity.topic + ", " + activity.minutes + " minutes";
    activityList.append(listItem);
  }
  
  // Update count
  resultStatus.textContent = items.length + " activities shown.";
}

// Handler for the search bar
function handleSearchSubmit(event) {
  event.preventDefault();

  // Get the value from the search input
  // Call a function to filter or find activities
  const matches = findActivities(activities, searchInput.value);

  // Render the result
  renderActivities(matches);
}

// Event listener to the form
searchForm.addEventListener("submit", handleSearchSubmit);

// Render initial data; test empty and repeat cases; restore initial data.
renderActivities(activities);