// home/static/home/js/chatbot.js

document.addEventListener('DOMContentLoaded', function() {
    const chatbotTrigger = document.getElementById('chatbotTrigger');
    const chatbotModal = document.getElementById('chatbotModal');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const closeBtn = document.getElementById('closeBtn');
    const sendBtn = document.getElementById('sendBtn');
    const messageInput = document.getElementById('messageInput');
    const chatMessages = document.getElementById('chatMessages');

    // Sample responses for demo (you can replace this with actual backend integration)
    const botResponses = [
        "Thanks for your message! I'm here to help.",
        "That's a great question. Let me think about that...",
        "I understand your concern. How can I assist you further?",
        "I'm still learning, but I'll do my best to help you!",
        "Would you like me to connect you with a human agent?",
        "I'm here 24/7 to assist you with any questions.",
        "That's interesting! Tell me more about that.",
        "I appreciate your patience. Let me help you with that."
    ];

    // Open chatbot modal
    function openChatbot() {
        chatbotModal.classList.add('active');
        modalBackdrop.classList.add('active');
        messageInput.focus();
        document.body.style.overflow = 'hidden';
    }

    // Close chatbot modal
    function closeChatbot() {
        chatbotModal.classList.remove('active');
        modalBackdrop.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Add message to chat
    function addMessage(content, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = isUser ? 'user-message' : 'bot-message';
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        messageContent.textContent = content;
        
        messageDiv.appendChild(messageContent);
        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Send message
    function sendMessage() {
        const message = messageInput.value.trim();
        if (!message) return;

        // Add user message
        addMessage(message, true);
        messageInput.value = '';

        // Disable send button temporarily
        sendBtn.disabled = true;
        
        // Simulate bot typing delay
        setTimeout(() => {
            const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
            addMessage(randomResponse);
            sendBtn.disabled = false;
            messageInput.focus();
        }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
    }

    // Event listeners
    chatbotTrigger.addEventListener('click', openChatbot);
    closeBtn.addEventListener('click', closeChatbot);
    modalBackdrop.addEventListener('click', closeChatbot);
    sendBtn.addEventListener('click', sendMessage);

    // Handle Enter key in input
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Prevent modal from closing when clicking inside it
    chatbotModal.addEventListener('click', function(e) {
        e.stopPropagation();
    });

    // Handle Escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && chatbotModal.classList.contains('active')) {
            closeChatbot();
        }
    });
});