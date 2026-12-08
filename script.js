console.log("Working");

// This are the selectors
const welcomeForm = document.getElementById("welcome-form");
const nicknameInput = document.querySelector("#nickname-input");
const welcomeMessage = document.querySelector("#welcome-message");

function getWelcomeMessage(nickname) {
  return "Welcome to the hub, " + nickname + ".";
}

// The event attribute is passed on by default
function handleWelcomeSubmit(event) {
  // by default all forms they perform an action
  event.preventDefault();

  console.log("this is my console log message");

  // The value attribute is from Inputs, cause they can hold values
  // Trim is a JS function that removes whitespaces at start and end of strings
  const nickname = nicknameInput.value.trim();

  if (nickname === "") {
    welcomeMessage.textContent = "Enter a fictional nickname.";
    return;
  }

  welcomeMessage.textContent = getWelcomeMessage(nickname);
}

welcomeForm.addEventListener("submit", printListOfNamesIntoHTML);

// In JS we have more forms of storing data in variables
const firstName = "Ulises";
const age = 80;
const canVote = true;

// We can store multiple elements
// That's where array comes
const listOfNames = [firstName, age, canVote, "Another string", 18290, false, "Adding more stuff", 12341];

console.log(listOfNames);

// How to access elements in an array
// Arrays start with 0
console.log(listOfNames[2]);

// How to go tru elements in an array?
// We use loops
for(const name of listOfNames) {
  console.log("Print element: ", name);
}

// Get the container from HTML
const tempContainer = document.getElementById("temp-container");

function printListOfNamesIntoHTML(event) {
  // Prevent the default submit event
  event.preventDefault();

  // Reset temp container
  tempContainer.textContent = "";

  for(const name of listOfNames) {
    const tempText = document.createElement("p");

    tempText.textContent = "Print element: " + name;

    tempContainer.append(tempText);
  }
}

