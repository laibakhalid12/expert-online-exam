//========================
// EXPERT AI CHATBOT
//========================

const chatBtn = document.getElementById("chat-btn");
const chatBox = document.getElementById("ai-chat");
const closeBtn = document.getElementById("close-chat");

const sendBtn = document.getElementById("send");
const messageInput = document.getElementById("message");

const chatBody = document.getElementById("chat-body");
const typing = document.getElementById("typing");

chatBtn.onclick = () => {

    chatBox.style.display = "flex";

    chatBtn.style.display = "none";

}

closeBtn.onclick = () => {

    chatBox.style.display = "none";

    chatBtn.style.display = "block";

}

messageInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        sendMessage();

    }

});

sendBtn.onclick = sendMessage;

function addUserMessage(text){

    chatBody.innerHTML +=

    `<div class="user">${text}</div>`;

    chatBody.scrollTop = chatBody.scrollHeight;

}

function addBotMessage(text){

    chatBody.innerHTML +=

    `<div class="bot">${text}</div>`;

    chatBody.scrollTop = chatBody.scrollHeight;

}

async function sendMessage(){

    const text = messageInput.value.trim();

    if(text==="") return;

    addUserMessage(text);

    messageInput.value="";

    typing.style.display="block";

    try{

        const response = await fetch(

        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${CONFIG.apiKey}`,

        {

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify({

                contents:[

                    {

                        parts:[

                            {

                                text:text

                            }

                        ]

                    }

                ]

            })

        });

        const data = await response.json();

        typing.style.display="none";

        const reply =

        data.candidates[0].content.parts[0].text;

        addBotMessage(reply);

    }

    catch(err){

typing.style.display="none";

console.error(err);

addBotMessage("❌ " + err.message);

}

}