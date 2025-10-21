const socket = io();
const joinBtn = document.getElementById("joinBtn");
const nameInput = document.getElementById("nameInput");
const raiseBtn = document.getElementById("raiseHandBtn");
const messages = document.getElementById("messages");
const nameSection = document.getElementById("nameSection");
const recitation = document.getElementById("recitation");

joinBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (!name) return alert("Please enter your name first!");
  
  socket.emit("setName", name);
  nameSection.style.display = "none";
  recitation.style.display = "block";
});

raiseBtn.addEventListener("click", () => {
  socket.emit("raiseHand");
});

socket.on("message", (msg) => {
  const p = document.createElement("p");
  p.textContent = msg;
  messages.appendChild(p);
});
