console.log("SCRIPT LOADED");

import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const button = document.getElementById("saveButton");

console.log(button);

button.addEventListener("click", async () => {
  console.log("BUTTON CLICKED");

  try {
    await addDoc(collection(window.db, "dailyLogs"), {
      sleep: 8,
      work: 5,
      mood: 7,
      energy: 8,
      exercise: true,
      date: new Date()
    });

    console.log("Saved!");
  } catch (error) {
    console.error("Error saving data:", error);
  }
});