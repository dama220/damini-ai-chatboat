function handleKey(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}

function sendMessage() {
    const input = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    const userMessage = input.value.trim();
    if (userMessage === "") return;

    // User message bubble
    const userDiv = document.createElement("div");
    userDiv.className = "user-message";
    userDiv.innerText = userMessage;
    chatBox.appendChild(userDiv);

    let botReply = generateReply(userMessage);

    // Bot message bubble
    const botDiv = document.createElement("div");
    botDiv.className = "bot-message";
    botDiv.innerText = botReply;
    chatBox.appendChild(botDiv);

    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}

function generateReply(message) {
    const text = message.toLowerCase();

    if (text.includes("skills")) {
        return "I have strong knowledge of HTML, CSS, JavaScript and currently learning React. I also understand basic Node.js and GitHub.";
    }

    if (text.includes("career gap")) {
        return "After marriage, I focused on family responsibilities. Now I am fully ready and committed to restarting my career in frontend development.";
    }

    if (text.includes("hire")) {
        return "I am dedicated, consistent and ready to learn. I can give 6-8 hours daily and looking for remote internship opportunities.";
    }

    if (text.includes("react")) {
        return "I am currently learning React. Some topics are challenging, but I practice regularly and build small projects.";
    }

    if (text.includes("experience")) {
        return "I am a fresher but have academic background in Computer Science and practical learning through online full stack development course.";
    }

    return "Thank you for your question. I am passionate about frontend development and looking for internship opportunities.";
}
