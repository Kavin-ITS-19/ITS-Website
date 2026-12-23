function toggleChat() {
  var chatBox = document.getElementById("chat-box");
  if (chatBox.style.display === "none" || chatBox.style.display === "") {
    chatBox.style.display = "flex";
  } else {
    chatBox.style.display = "none";
  }
}
function teams() {
  var PMS = document.getElementById("PMS");
  if (PMS) {
    PMS.style.display = "none";
  }
}

function sendMessage() {
  var userInput = document.getElementById("userInput");
  var chatBody = document.querySelector(".chat-body");

  if (userInput.value.trim() !== "") {
    var userMessage = document.createElement("p");
    userMessage.textContent = userInput.value;
    userMessage.className = "user-message";
    
    chatBody.appendChild(userMessage);

    // Generate bot response
    var botResponse = getBotResponse(userInput.value);
    var botMessage = document.createElement("p");
    botMessage.textContent = botResponse;
    botMessage.className = "bot-message";
    chatBody.appendChild(botMessage);

    userInput.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;
  }
}

function getBotResponse(input) {
  input = input.toLowerCase();
  console.log(input);

  if (input.includes("our products")) {
    var bmsButton = document.createElement("button");
    bmsButton.innerHTML = "BMS";
    bmsButton.id = "bmsButton";
    bmsButton.type = "submit";
    bmsButton.className = "btn";
  
    var crmButton = document.createElement("button");
    crmButton.innerHTML = "CRM";
    crmButton.id = "crmButton";
    crmButton.type = "submit";
    crmButton.className = "btn";
  
    var buttonContainer = document.getElementById("buttonContainer");

    if (buttonContainer) {
      buttonContainer.innerHTML = "";
      buttonContainer.appendChild(bmsButton);
      buttonContainer.appendChild(crmButton);
    } else {
      console.log("Container not found. Ensure there is an element with id 'buttonContainer' in your HTML.");
    }

    return ""; 
  } else if (input.includes("")) {
    return "For further queries, kindly contact us or mail us";
  } else if (input.includes("what is your name")) {
    return "I'm your friendly chat bot for Aruvi Product!";
  } else if (input.includes("help")) {
    return "Sure, I'm here to help! What do you need assistance with?";
  } else if (input.includes("aruvi project deadline")) {
    return "June 22 is the deadline";
  } else if (input.includes("how many days left for the project to end")) {
    return "Hurry up Guys! 8 days left";
  } else if (input.includes("languages used in aruvi")) {
    return "HTML, CSS, JAVASCRIPT, PYTHON, PL/SQL, JAVA, PHP";
  } else if (input.includes("bye")) {
    return "Goodbye! Have a great day!";
  } else {
    return "I'm not sure how to respond to that. Can you please rephrase?";
  }
}

// Accessing DOM elements
const chatArea = document.getElementById('chat-area');
const optionsContainer = document.getElementById('options-container');
let currentMessage = null; // Variable to keep track of the currently displayed message

// Function to hide all buttons and messages
function clearPreviousContent() {
  //   // Hide all messages
    const messages = document.querySelectorAll('.user-message');
    messages.forEach(message => message.style.display = 'none');
    

  //   // Remove all buttons
    const buttons = document.querySelectorAll('.option-btn');
   buttons.forEach(button => button.style.display = 'none');
//
 }
function clearPreviousMsg() 
{
 
  const messages = document.querySelectorAll('.user-message');
    messages.forEach(message => message.style.display = 'none');
    
 }



function handleOptionClick(optionValue, parentButton = null) {
    // Clear previous content
    // clearPreviousContent()
    if (optionValue === 1 ||optionValue ===2 ||optionValue ===3 || optionValue ===4 )
    {
      clearPreviousContent()
    }
       
    if (optionValue === 'Web development') {
      // clearPreviousContent()
      clearPreviousMsg()
        // showMessage('Done both Static and Dynamic websites', parentButton );
        const userMessage = document.createElement('p');
        userMessage.className = 'user-message';
        userMessage.textContent = 'Web development';
        chatArea.appendChild(userMessage);
    } if (optionValue === 'Web development') {
      // clearPreviousContent()
      // clearPreviousMsg()
        // showMessage('Done both Static and Dynamic websites', parentButton );
        const userMessage = document.createElement('p');
        userMessage.className = 'user-message';
        userMessage.textContent = 'Done both Static and Dynamic websites';
        chatArea.appendChild(userMessage);
    }
    if (optionValue === 'Personal Branding') {
      clearPreviousMsg()
        // showMessage('Done both Static and Dynamic websites', parentButton );
        const userMessage = document.createElement('p');
        userMessage.className = 'user-message';
        userMessage.textContent = 'Personal Branding';
        chatArea.appendChild(userMessage);
        // showMessage('Build and enhance your professional presence on LinkedIn with our personal branding services.', parentButton,);
    } if (optionValue === 'Personal Branding') {
      // clearPreviousMsg()
        // showMessage('Done both Static and Dynamic websites', parentButton );
        const userMessage = document.createElement('p');
        userMessage.className = 'user-message';
        userMessage.textContent = 'Build and enhance your professional presence on LinkedIn with our personal branding services';
        chatArea.appendChild(userMessage);
        // showMessage('Build and enhance your professional presence on LinkedIn with our personal branding services.', parentButton,);
    }
    if (optionValue === 'Influencer Marketing') {
      clearPreviousMsg()
        // showMessage('Done both Static and Dynamic websites', parentButton );
        const userMessage = document.createElement('p');
        userMessage.className = 'user-message';
        userMessage.textContent = 'Influencer Marketing';
        chatArea.appendChild(userMessage);
        // showMessage('Connect you with micro influencers, celebrity influencers who resonate with your target audience, creating authentic and impactful campaigns.', parentButton);
    } if (optionValue === 'Influencer Marketing') {
      // clearPreviousMsg()
        // showMessage('Done both Static and Dynamic websites', parentButton );
        const userMessage = document.createElement('p');
        userMessage.className = 'user-message';
        userMessage.textContent = 'Connect you with micro influencers, celebrity influencers who resonate with your target audience, creating authentic and impactful campaigns.';
        chatArea.appendChild(userMessage);
        // showMessage('Connect you with micro influencers, celebrity influencers who resonate with your target audience, creating authentic and impactful campaigns.', parentButton);
    }
    if (optionValue === 'Creative services') {
      clearPreviousMsg()
        // showMessage('Done both Static and Dynamic websites', parentButton );
        const userMessage = document.createElement('p');
        userMessage.className = 'user-message';
        userMessage.textContent = 'Creative services';
        chatArea.appendChild(userMessage);
        // showMessage('We specialize in Point of Sale Creatives, Packshots, 3D Rendering, Professional Photoshoots, and Video Editing Services, all crafted to captivate and engage your audience.', parentButton);
    } if (optionValue === 'Creative services') {
      // clearPreviousMsg()
        // showMessage('Done both Static and Dynamic websites', parentButton );
        const userMessage = document.createElement('p');
        userMessage.className = 'user-message';
        userMessage.textContent = 'We specialize in Point of Sale Creatives, Packshots, 3D Rendering, Professional Photoshoots, and Video Editing Services, all crafted to captivate and engage your audience';
        chatArea.appendChild(userMessage);
        // showMessage('We specialize in Point of Sale Creatives, Packshots, 3D Rendering, Professional Photoshoots, and Video Editing Services, all crafted to captivate and engage your audience.', parentButton);
    } 
    if (optionValue === 'Oracle OAF') { clearPreviousMsg()
        const userMessage = document.createElement('p');
        userMessage.className = 'user-message';
        userMessage.textContent = 'Oracle OAF';
        chatArea.appendChild(userMessage);
    } 
    if (optionValue === 'Oracle OAF') {
      // showbutton('Oracle OAF', parentButton);
        // showMessage('we have done Customizable and scalable web-based enterprise applications, enabling businesses to create tailored solutions that integrate seamlessly with Oracle E-Business Suite.', parentButton);
        // clearPreviousMsg()
        const userMessage = document.createElement('p');
        userMessage.className = 'user-message';
        userMessage.textContent = 'EBS upgrade,support services';
        chatArea.appendChild(userMessage);
    } 
    else {
        const newOptions = getNewOptions(optionValue);
        newOptions.forEach(option => {
            const button = document.createElement('button');
            button.className = option.className || 'option-btn';
            button.textContent = option.label;
            button.onclick = () => handleOptionClick(option.value, button);

            if (parentButton) {
                parentButton.insertAdjacentElement('afterend', button);
            } else {
                optionsContainer.appendChild(button);
            }
        });
    }
    
    if (optionValue === 3) {
      // Display "Hi" when BMS is clicked
      const userMessage = document.createElement('p');
      userMessage.className = 'user-message';
      userMessage.textContent = 'Thank you for reaching out to our support team.';
      chatArea.appendChild(userMessage);
    }

    if (optionValue === 3) {
      // Display "Hi" when BMS is clicked
      const userMessage = document.createElement('p');
      userMessage.className = 'user-message';
      userMessage.textContent = 'We apologize for any inconvenience caused. To assist you better and resolve your issue promptly, please email the details of your concern to info@ilantechsolutions.com';
      chatArea.appendChild(userMessage);
    }
    if (optionValue === 3) {
      // Display "Hi" when BMS is clicked
      const userMessage = document.createElement('p');
      userMessage.className = 'user-message';
      userMessage.textContent = 'Our team will address your issue as soon as possible.';
      chatArea.appendChild(userMessage);
    }
    if (optionValue === 2) {
      // Display "Hi" when BMS is clicked
      const userMessage = document.createElement('p');
      userMessage.className = 'user-message';
      userMessage.textContent = 'Please contact our website';
      chatArea.appendChild(userMessage);
    }
    if (optionValue === 1) {
      const userMessage = document.createElement('p');
      userMessage.className = 'user-message';
      userMessage.textContent = 'BMS';
      chatArea.appendChild(userMessage);
      
    }
    if (optionValue === 1) {
      // Display "Hi" when BMS is clicked
      const userMessage = document.createElement('p');
      userMessage.className = 'user-message';
      userMessage.textContent = 'CRM';
      chatArea.appendChild(userMessage);
      
    }
    if (optionValue === 1) {
      // Display "Hi" when BMS is clicked
      const userMessage = document.createElement('p');
      userMessage.className = 'user-message';
      userMessage.textContent = 'Billing System';
      chatArea.appendChild(userMessage);
      
    }  
    
    
    if (optionValue === 4) {
    
    if (!document.querySelector('button[data-value="Services"]')) {
      const oafButton = document.createElement('button');
      oafButton.className = 'option-btn';
      oafButton.textContent = 'Oracle OAF';
      oafButton.dataset.value = 'OAF';
      oafButton.onclick = () => handleOptionClick('Oracle OAF');

      optionsContainer.appendChild(oafButton);
  }
  if (!document.querySelector('button[data-value="Services"]')) {
    const apexButton = document.createElement('button');
    apexButton.className = 'option-btn';
    apexButton.textContent = 'Oracle Apex';
    // oafButton.dataset.value = 'OAF';
    apexButton.onclick = () => handleOptionClick('Oracle Apex');
    optionsContainer.appendChild(apexButton);
    
}
if (!document.querySelector('button[data-value="Services"]')) {
  const webButton = document.createElement('button');
  webButton.className = 'option-btn';
  webButton.textContent = 'Web development';
  // oafButton.dataset.value = 'OAF';
  webButton.onclick = () => handleOptionClick('Web development');
  optionsContainer.appendChild(webButton);
 
  
}
if (!document.querySelector('button[data-value="Services"]')) {
  const webdButton = document.createElement('button');
  webdButton.className = 'option-btn';
  webdButton.textContent = 'Web design';
  // oafButton.dataset.value = 'OAF';
  webdButton.onclick = () => handleOptionClick('Web design');
  optionsContainer.appendChild(webdButton);
  
}
if (!document.querySelector('button[data-value="Services"]')) {
  const perButton = document.createElement('button');
  perButton.className = 'option-btn';
  perButton.textContent = 'Personal Branding';
  // oafButton.dataset.value = 'OAF';
  perButton.onclick = () => handleOptionClick('Personal Branding');
  optionsContainer.appendChild(perButton);
  
}
if (!document.querySelector('button[data-value="Services"]')) {
  const creButton = document.createElement('button');
  creButton.className = 'option-btn';
  creButton.textContent = 'Creative services';
  // oafButton.dataset.value = 'OAF';
  creButton.onclick = () => handleOptionClick('Creative services');
  optionsContainer.appendChild(creButton);
  
}
if (!document.querySelector('button[data-value="Services"]')) {
  const infButton = document.createElement('button');
  infButton.className = 'option-btn';
  infButton.textContent = 'Influencer Marketing';
  // oafButton.dataset.value = 'OAF';
  infButton.onclick = () => handleOptionClick('Influencer Marketing');
  optionsContainer.appendChild(infButton);
  
}

}


    chatArea.scrollTop = chatArea.scrollHeight;
}


function showMessage(message, parentButton) {
    const userMessage = document.createElement('p');
    userMessage.className = 'user-message';
    userMessage.textContent = message;

    // Update currentMessage with the new message
    currentMessage = userMessage;

    if (parentButton) {
        parentButton.insertAdjacentElement('afterend', userMessage);
    } else {
        chatArea.appendChild(userMessage);
    }
    
}


function getNewOptions(optionNumber) {
    const options = {
        1: [{ label: 'Our Product', value: 'Our Product' }],
        2: [{ label: 'Enquire Us', value: 'Enquire Us' }],
        3: [{ label: 'Customer Support', value: 'Customer Support', class: 'option-border' }],
        4: [{ label: 'Services', value: 'Services' }],
      
    };

    return options[optionNumber] || [];
}





