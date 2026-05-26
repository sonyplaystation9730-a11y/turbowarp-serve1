const WebSocket = require("ws");

const PORT = process.env.PORT || 8080;

const wss = new WebSocket.Server({ port: PORT });

console.log("Сервер запущен");

wss.on("connection", (ws) => {
    console.log("Игрок подключился");

    ws.send("connected");
});
