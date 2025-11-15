import { useState, useRef, useEffect } from 'react'
import Head from 'next/head'

export default function Home() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I'm your AI assistant. How can I help you today?", sender: 'ai', time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) }
  ])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const generateAIResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()

    // Pattern matching for intelligent responses
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return "Hello! How can I assist you today? 😊"
    }

    if (lowerMessage.includes('how are you')) {
      return "I'm doing great, thank you for asking! I'm here to help you with anything you need. How about you?"
    }

    if (lowerMessage.includes('your name') || lowerMessage.includes('who are you')) {
      return "I'm your AI assistant! I'm here to chat with you and help answer questions. What would you like to know?"
    }

    if (lowerMessage.includes('time')) {
      return `The current time is ${new Date().toLocaleTimeString()}. Is there anything else I can help you with?`
    }

    if (lowerMessage.includes('date') || lowerMessage.includes('today')) {
      return `Today is ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}. How can I assist you further?`
    }

    if (lowerMessage.includes('weather')) {
      return "I don't have access to real-time weather data, but I'd recommend checking a weather app or website for accurate forecasts! ☀️🌧️"
    }

    if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
      return "You're very welcome! Feel free to ask me anything else. 😊"
    }

    if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
      return "Goodbye! Have a wonderful day! Come back anytime you need help. 👋"
    }

    if (lowerMessage.includes('help')) {
      return "I'm here to help! You can ask me questions, have a conversation, or just chat. What would you like to talk about?"
    }

    if (lowerMessage.includes('joke')) {
      const jokes = [
        "Why don't scientists trust atoms? Because they make up everything! 😄",
        "What do you call a bear with no teeth? A gummy bear! 🐻",
        "Why did the scarecrow win an award? He was outstanding in his field! 🌾",
        "What do you call a fake noodle? An impasta! 🍝",
        "Why did the bicycle fall over? Because it was two-tired! 🚲"
      ]
      return jokes[Math.floor(Math.random() * jokes.length)]
    }

    if (lowerMessage.includes('favorite color')) {
      return "I don't see colors, but I've heard blue is quite popular! What's yours? 🎨"
    }

    if (lowerMessage.includes('love you')) {
      return "That's very sweet! I'm here whenever you need me. 💙"
    }

    if (lowerMessage.match(/\b(calculate|math|plus|minus|times|divided)\b/) || lowerMessage.match(/\d+\s*[\+\-\*\/]\s*\d+/)) {
      try {
        const match = lowerMessage.match(/(\d+)\s*([\+\-\*\/])\s*(\d+)/)
        if (match) {
          const num1 = parseFloat(match[1])
          const operator = match[2]
          const num2 = parseFloat(match[3])
          let result

          switch(operator) {
            case '+': result = num1 + num2; break
            case '-': result = num1 - num2; break
            case '*': result = num1 * num2; break
            case '/': result = num2 !== 0 ? num1 / num2 : 'undefined (division by zero)'; break
          }

          return `The answer is ${result}! 🧮`
        }
      } catch (e) {}
      return "I can help with basic math! Try asking something like '5 + 3' or '10 * 2'. 🔢"
    }

    if (lowerMessage.includes('how old are you')) {
      return "I'm timeless! I exist in the digital realm. 🤖✨"
    }

    if (lowerMessage.includes('smart') || lowerMessage.includes('intelligent')) {
      return "Thank you! I try my best to be helpful. I'm always learning from our conversations! 🧠"
    }

    // Default contextual responses
    const defaultResponses = [
      "That's interesting! Tell me more about that.",
      "I understand. What else would you like to discuss?",
      "That's a great point! How can I help you with that?",
      "I see what you mean. Is there anything specific you'd like to know?",
      "Thanks for sharing! What else is on your mind?",
      "Interesting perspective! Would you like to explore that further?",
      "I'm here to help! What would you like to know more about?",
      "That sounds important to you. How can I assist?",
      "I appreciate you sharing that with me! What else can I help with?",
      "Got it! Is there anything else you'd like to talk about?"
    ]

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleSend = () => {
    if (inputText.trim() === '') return

    const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    const userMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      time: currentTime
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsTyping(true)

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputText)
      const aiMessage = {
        id: messages.length + 2,
        text: aiResponse,
        sender: 'ai',
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 500 + Math.random() * 1000)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      <Head>
        <title>WhatsApp AI Agent</title>
        <meta name="description" content="AI-powered WhatsApp chat interface" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💬</text></svg>" />
      </Head>

      <div className="app-container">
        <div className="chat-container">
          {/* Header */}
          <div className="chat-header">
            <div className="header-content">
              <div className="avatar">🤖</div>
              <div className="header-info">
                <div className="contact-name">AI Assistant</div>
                <div className="contact-status">Online</div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="messages-container">
            <div className="messages-wrapper">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`message ${message.sender === 'user' ? 'user-message' : 'ai-message'}`}
                >
                  <div className="message-content">
                    <div className="message-text">{message.text}</div>
                    <div className="message-time">{message.time}</div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="message ai-message">
                  <div className="message-content">
                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input */}
          <div className="input-container">
            <div className="input-wrapper">
              <button className="emoji-button">😊</button>
              <input
                type="text"
                className="message-input"
                placeholder="Type a message"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button
                className="send-button"
                onClick={handleSend}
                disabled={inputText.trim() === ''}
              >
                <svg viewBox="0 0 24 24" width="24" height="24">
                  <path fill="currentColor" d="M2,21L23,12L2,3V10L17,12L2,14V21Z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
