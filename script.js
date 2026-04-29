const API_KEY = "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
";

const chatbox = document.getElementById("chatbox");
const input = document.getElementById("message");

async function sendMessage() {
    const message = input.value.trim();
    if (!message) return;

    addMessage("You", message, "user");
    input.value = "";

    showTyping();

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + API_KEY
            },
            body: JSON.stringify({
                model: "gpt-4.1-mini",
                messages: [
                    { role: "system", content: "You are a helpful assistant." },
                    { role: "user", content: message }
                ]
            })
        });

        const data = await response.json();
        removeTyping();

        const reply = data.choices[0].message.content;
        addMessage("Bot", reply, "bot");

    } catch (error) {
        removeTyping();
        addMessage("Bot", "Error: Unable to connect.", "bot");
    }
}

function addMessage(sender, text, className) {
    const msg = document.createElement("div");
    msg.classList.add("msg", className);
    msg.innerHTML = `<b>${sender}:</b> ${text}`;
    chatbox.appendChild(msg);
    chatbox.scrollTop = chatbox.scrollHeight;
}

function showTyping() {
    const typing = document.createElement("div");
    typing.id = "typing";
    typing.classList.add("msg", "bot");
    typing.innerHTML = "<i>Bot is typing...</i>";
    chatbox.appendChild(typing);
    chatbox.scrollTop = chatbox.scrollHeight;
}

function removeTyping() {
    const typing = document.getElementById("typing");
    if (typing) typing.remove();
}

input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});