// Day 27 TODO: create three fictional activity titles in an array.
const activityTitles = ["Reading circle", "Music Studio", "Garden Club"];

// Select the list and status elements.
const activityList = document.querySelector("#activity-list");
const resultStatus = document.querySelector("#result-status");

// First we select the button in JS
const addActivityCta = document.getElementById("add-activity");

// Define/create renderTitles(items), clearing before a for...of loop.
function renderTitles(items) {
  activityList.replaceChildren();

  // Create each list item, set textContent, append it, and update the count.
  for(const title of activityTitles) {
    const listItem = document.createElement("li");
    listItem.textContent = title;
    activityList.append(listItem);
  }

  // Update count
  resultStatus.textContent = items.length + " activities shown.";
}

// Render and check a repeated render. No completed answer is supplied.
renderTitles(activityTitles);

// read/observe length and the first item; push a fourth title once.
activityTitles.push("Drawing Studio");

// Render the list again
renderTitles(activityTitles);

// HandleAddActivity function
function handleAddActivity() {
  const newActivity = prompt("Give us your activity");

  activityTitles.push(newActivity);

  renderTitles(activityTitles);
}

// Set up the event listener
addActivityCta.addEventListener("click", handleAddActivity);