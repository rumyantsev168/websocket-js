const WebSocket = require("ws");
const serverPort = "8080";
const cDim = "\x1b[2m";
const cNorm = "\x1b[0m";

// sends messages to client
function reply(ws, message, delay) {
    setTimeout(() => {
        ws.send(JSON.stringify({ type: "message", content: message }));
        console.log("[" + newDate.today(), newDate.timeNow() + "]", cDim + "Server:" + cNorm, message);
    }, delay);
};

// newDate.today() returns current date in format DD/MM/YYYY
// newDate.timeNow() returns current time in format HH:MM:SS
var newDate = new Date();
Date.prototype.today = function() {
    return ((this.getDate() < 10)?"0":"") + this.getDate() +"/"+(((this.getMonth()+1) < 10)?"0":"") + (this.getMonth()+1) +"/"+ this.getFullYear()
};
Date.prototype.timeNow = function() {
    return ((this.getHours() < 10)?"0":"") + this.getHours() +":"+ ((this.getMinutes() < 10)?"0":"") + this.getMinutes() +":"+ ((this.getSeconds() < 10)?"0":"") + this.getSeconds()
};

// opening WebSocket
const wss = new WebSocket.Server({ port: serverPort });
wss.on("connection", ws => {
    console.log("[" + newDate.today(), newDate.timeNow() + "]", "Client connected");
    ws.on("message", message => {
        const parsedMessage = JSON.parse(message);
        if (parsedMessage.content) { console.log("[" + newDate.today(), newDate.timeNow() + "]", cDim + "Client:" + cNorm, parsedMessage.content) };
        if (parsedMessage.content == "hey") { reply(ws, "hey back!!", 250) }
        else if (parsedMessage.content.toLowerCase() == "hello server!") { reply(ws, "hello client!", 250) }
        else if (parsedMessage.content.toLowerCase() == ".stop") { console.log(`[${newDate.today()} ${newDate.timeNow()}] WebSocket server closed on port`, serverPort); ws.close(); process.exit(0) };
    });
    ws.on("close", () => { console.log("[" + newDate.today(), newDate.timeNow() + "]", "Client connected") });
    ws.on("error", error => { console.error("WebSocket error:", error) });
});
console.log(`[${newDate.today()} ${newDate.timeNow()}] WebSocket server started on port`, serverPort);