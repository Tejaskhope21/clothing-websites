// src/Components/Chatbot/Chatbot.js
import React, { useState, useEffect, useRef } from "react";
import "./Chatbot.css"; // We'll create this next

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);

    // Fixed FAQ Data (Customize with your store's answers)
    const faqData = [
        {
            keywords: ["shipping", "delivery", "how long", "arrive"],
            answer: "Shipping takes 3-5 business days within India. International: 7-14 days. Free over ₹999!",
        },
        {
            keywords: ["return", "refund", "exchange"],
            answer: "30-day returns on unused items. Email support@yourstore.com with your order #.",
        },
        {
            keywords: ["payment", "pay", "methods"],
            answer: "We accept UPI, Credit/Debit Cards, Net Banking, Paytm, Google Pay.",
        },
        {
            keywords: ["track", "order status", "where is my order"],
            answer: "Log in to your account or check the tracking link in your confirmation email.",
        },
        {
            keywords: ["size", "fit", "guide"],
            answer: "Check the size chart on the product page. Need help? Contact us!",
        },
        {
            keywords: ["discount", "coupon", "promo"],
            answer: "Apply promo codes at checkout. First-time users get 10% off!",
        },
        {
            keywords: ["cancel", "order cancel"],
            answer: "You can cancel within 1 hour via your account dashboard.",
        },
        {
            keywords: ["contact", "support", "help"],
            answer: "Email: support@yourstore.com | Phone: +91-9876543210 | 10 AM - 8 PM IST",
        },
    ];

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    // Greeting on first open
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setTimeout(() => {
                addMessage("bot", "Hi! I'm here to help. Ask me about shipping, returns, or payments!");
            }, 300);
        }
    }, [isOpen]);

    const addMessage = (sender, text) => {
        setMessages((prev) => [...prev, { sender, text }]);
    };

    const sendMessage = () => {
        if (!input.trim()) return;

        const userMsg = input.toLowerCase().trim();
        addMessage("user", input);
        setInput("");

        // Find matching FAQ
        const match = faqData.find((faq) =>
            faq.keywords.some((kw) => userMsg.includes(kw))
        );

        const botReply = match
            ? match.answer
            : "Sorry, I didn't understand. Try asking about shipping, returns, or payments!";

        setTimeout(() => addMessage("bot", botReply), 500);
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") sendMessage();
    };

    return (
        <>
            {/* Toggle Button */}
            <button className="chatbot-toggle" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? "✕" : "💬"}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="chatbot-container">
                    <div className="chatbot-header">
                        <span>YourStore Help Bot</span>
                        <button onClick={() => setIsOpen(false)} className="close-btn">
                            ✕
                        </button>
                    </div>
                    <div className="chatbot-messages">
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`message ${msg.sender === "bot" ? "bot" : "user"}`}
                            >
                                {msg.sender === "bot" ? "Bot: " : "You: "}
                                {msg.text}
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>
                    <div className="chatbot-input">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ask about shipping, returns..."
                        />
                        <button onClick={sendMessage}>Send</button>
                    </div>
                </div>
            )}
        </>
    );
};

export default Chatbot;