// import bio context
 import { aboutMe } from "./aboutMe.js";
const chatBody = document.querySelector(".chat-body");
const messageInput = document.querySelector(".message-input");
const sendMessageButton = document.querySelector("#send-message");

const chatbotToggler = document.querySelector("#chatbot-toggler");
const closeChatbot = document.querySelector("#close-chatbot");
const API_KEY = "AIzaSyCxbyqkhJ7H9_0tCAf0meYyZ47QWEA-iHY";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

const userData = {
    message:null
}
const initialInputHeight = messageInput.scrollHeight;
//create message element
const createMessageElement = (content,...classes) => {
    const div = document.createElement("div");
    div.classList.add("message", ...classes);
    div.innerHTML = content;
    return div;
}
//bot response AI
const generateBotResponse =async (incomingMessageDiv) => {
  const messageElement = incomingMessageDiv.querySelector(".message-text");
    //request option
    const requestOption = {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body:JSON.stringify({
            contents:[{
                 parts: [{
      text: `${aboutMe}\n\nUser question: ${userData.message}`
    }]
            }]
        })
    }
    try{
        //FETCH bot response AI
    const response = await fetch(API_URL, requestOption);
    const data =  await response.json();
    if(!response.ok) throw new Error(data.error.message);
    //Extract and display bot text
    const apiResponseText = data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g, "$1").trim();
    messageElement.innerText = apiResponseText;
    }
    catch(error){
     console.log(error);
     messageElement.innerText = error.message;
     messageElement.style.color = "#ff0000";

    } finally {
        incomingMessageDiv.classList.remove("thinking");
        chatBody.scrollTo({top: chatBody.scrollHeight, behavior: "smooth"});
    }
}
//Handle outgoing messages
const handleOutgoingMessage =(e) => {
    e.preventDefault();

    userData.message = messageInput.value.trim();
    messageInput.value = "";
    messageInput.dispatchEvent(new Event("input"))
    //display user message
const messageContent = `<div class="message-text"></div>`;

const outgoingMessageDiv =    createMessageElement(messageContent, "user-message")
outgoingMessageDiv.querySelector(".message-text").textContent = userData.message;
chatBody.appendChild(outgoingMessageDiv);
chatBody.scrollTo({top: chatBody.scrollHeight, behavior: "smooth"});

setTimeout(() => {
    //thunking indicator
const messageContent = `<i class='bx bx-bot'></i>
                <div class="message-text">
                    <div class="thinking-indicator">
                        <div class="dot"></div>
                        <div class="dot"></div>
                        <div class="dot"></div>
                    </div>
                </div>`;

const incomingMessageDiv = createMessageElement(messageContent, "bot-message", "thinking");
chatBody.appendChild(incomingMessageDiv);
chatBody.scrollTo({top: chatBody.scrollHeight, behavior: "smooth"});
generateBotResponse(incomingMessageDiv);
 },600);
}
//handle Enter key press for sending message
messageInput.addEventListener("keydown", (e) =>{
    const userMessage = e.target.value.trim();
    if(e.key == "Enter" && userMessage && !e.shiftKey && window.innnerWidth > 768){
        handleOutgoingMessage(e);

    }
    

})
//adjust input field
messageInput.addEventListener("input", () => {
    messageInput.style.height = `${initialInputHeight}px`;
    messageInput.style.height = `${messageInput.scrollHeight}px`;
    document.querySelector("chat-form").style.borderRadius = messageInput.scrollHeight > initialInputHeight ? "15px":"32px";
})
sendMessageButton.addEventListener("click", (e) => handleOutgoingMessage(e))


chatbotToggler.addEventListener("click", () => document.body.classList.toggle("show-chatbot"));
 closeChatbot.addEventListener("click", () => document.body.classList.remove("show-chatbot"));
// ✅ Quick prompts click
document.querySelectorAll(".prompt-btn").forEach(button => {
  button.addEventListener("click", () => {
    messageInput.value = button.textContent;
    handleOutgoingMessage(new Event("click")); // reuse same handler
  });
});