const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);
const PORT = 3000;

app.use(express.static("public"));

// store names by socket.id
const users = {};

io.on("connection", (socket) => {
  console.log("Connected:", socket.id);

  // when user submits a name
  socket.on("setName", (name) => {
    users[socket.id] = name || "Anonymous";
    io.emit("message", `${users[socket.id]} is present.`);
  });

  socket.on("raiseHand", () => {
    const name = users[socket.id] || "Unknown user";
    io.emit("message", `${name} raised hand!`);
  });

  socket.on("disconnect", () => {
    const name = users[socket.id] || "Someone";
    io.emit("message", `${name} left.`);
    delete users[socket.id];
  });
});

http.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
