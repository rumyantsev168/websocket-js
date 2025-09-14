const chatInput = document.getElementById("chat-input");
const chatOutput = document.getElementById("chat-output");
document.addEventListener("keydown", () => checkForEnter(event));

var newDate = new Date();
Date.prototype.today = function() {
    return ((this.getDate() < 10)?"0":"") + this.getDate() +"/"+(((this.getMonth()+1) < 10)?"0":"") + (this.getMonth()+1) +"/"+ this.getFullYear()
};
Date.prototype.timeNow = function() {
    return ((this.getHours() < 10)?"0":"") + this.getHours() +":"+ ((this.getMinutes() < 10)?"0":"") + this.getMinutes() +":"+ ((this.getSeconds() < 10)?"0":"") + this.getSeconds()
};

function checkForEnter(event) { if (event.key == "Enter") { sendCurrentMessage() } };

function sendCurrentMessage() {
    try {
        ws.send(JSON.stringify({ type: "message", content: chatInput.value }));
        displayMessage("Client", chatInput.value);
        chatInput.value = "";
    } catch (err) {
        alert("Failed to send message!");
        console.error(err);
    };
};

function displayMessage(who, content) {
    let outputLine = document.createElement("p");
    outputLine.title = `Sent on ${newDate.today()} at ${newDate.timeNow()}`;
    outputLine.innerHTML = `<span class="sender">${who}:</span> ${content}`;
    chatOutput.insertBefore(outputLine, chatOutput.childNodes[0]);
};

const ws = new WebSocket("ws://localhost:8080");
ws.onopen = () => {
    chatInput.disabled = false;
    console.log(`[${newDate.today()} ${newDate.timeNow()}] WebSocket connected!`);
};
ws.onclose = () => {
    chatInput.disabled = true;
    console.log(`[${newDate.today()} ${newDate.timeNow()}] WebSocket disconnected!`);
};
ws.onmessage = (event) => { displayMessage("Server", JSON.parse(event.data).content) };