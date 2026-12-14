const { PeerServer } = require("peer");

const server = PeerServer({
  port: process.env.PORT || 9000,
  path: "/myapp",
  proxied: true
});

server.on("connection", client => {
  console.log("Подключился:", client.getId());
});

server.on("disconnect", client => {
  console.log("Отключился:", client.getId());
});

console.log("PeerJS Server запущен");
