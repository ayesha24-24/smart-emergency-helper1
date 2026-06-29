const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const messages = document.getElementById("messages");

// Welcome message
messages.innerHTML += `
<div class="message bot">
Bot: Hello! I am your Emergency Assistant. How can I help you today?
</div>
`;

sendBtn.addEventListener("click", sendMessage);

// Send message when Enter key is pressed
userInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

function sendMessage() {

    let text = userInput.value.trim();

    if (text === "") {
        return;
    }

    messages.innerHTML += `
    <div class="message user">
        You: ${text}
    </div>
    `;

    let reply = getBotResponse(text.toLowerCase());

    messages.innerHTML += `
    <div class="message bot">
        Bot: ${reply}
    </div>
    `;

    userInput.value = "";
    messages.scrollTop = messages.scrollHeight;
}

function getBotResponse(text) {

    if (text.includes("burn")) {
        return "Cool the burn under running water for 20 minutes and cover it with a clean cloth.";
    }

    else if (text.includes("bleeding")) {
        return "Apply direct pressure and seek medical help if bleeding is severe.";
    }

    else if (text.includes("heart")) {
        return "Call emergency services immediately and keep the person calm.";
    }

    else if (text.includes("snake")) {
        return "Keep the person still and seek immediate medical help.";
    }

    else if (text.includes("fracture")) {
        return "Keep the injured area still and do not move the bone.";
    }

    else if (text.includes("faint")) {
        return "Lay the person flat and raise their legs slightly.";
    }

    else if (text.includes("choking")) {
        return "Encourage coughing and give back blows if necessary.";
    }

    else if (text.includes("shock")) {
        return "Turn off the power source and call emergency services.";
    }

    else if (text.includes("poison")) {
        return "Call emergency services and do not force vomiting.";
    }

    else if (text.includes("dog")) {
        return "Wash the wound with soap and water and visit a doctor immediately.";
    }

    else {
        return "I don't understand. Please ask about burns, bleeding, fractures, choking, fainting, snake bites, poisoning, or electric shock.";
    }
}