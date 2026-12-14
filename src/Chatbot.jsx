import { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  ArrowRight,
  MessageSquare,
} from "lucide-react";

import "./Chatbot.css";

// WhatsApp number in international format
const WHATSAPP_NUMBER = "2347046573961";

const services = [
  "Website Development",
  "Mobile App Development",
  "UI/UX Design",
  "Business Automation",
  "Cybersecurity",
  "Cloud Solutions",
];

const projects = [
  {
    name: "Critic Archive",
    url: "https://criticsarchive.com",
    description: "A digital platform for content and criticism.",
  },
  {
    name: "Korgix",
    url: "https://korgix.xyz",
    description: "A digital product and technology project.",
  },
  {
    name: "ScholarPilot",
    url: "https://scholarpilotwaitlist.vercel.app",
    description: "An educational platform accepting waitlist registrations.",
  },
];

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! 👋 Welcome to Deliver Technologies. I'm Deliver Assistant. How can I help you today?",
    },
  ]);

  const [step, setStep] = useState("menu");

  const [lead, setLead] = useState({
    name: "",
    phone: "",
    project: "",
  });

  const [input, setInput] = useState("");

  const messagesEndRef = useRef(null);

  // Automatically scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // Close chatbot with Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const botReply = (text) => {
    setMessages((prev) => [
      ...prev,
      { sender: "bot", text },
    ]);
  };

  const userMessage = (text) => {
    setMessages((prev) => [
      ...prev,
      { sender: "user", text },
    ]);
  };

  const showMenu = () => {
    setStep("menu");
    botReply("What would you like to know about Deliver?");
  };

  const handleOption = (option) => {
    userMessage(option);

    if (option === "Our Services") {
      botReply(
        "At Deliver Technologies, we provide professional digital solutions:\n\n" +
          services.map((service) => "• " + service).join("\n") +
          "\n\nWould you like to discuss a project?"
      );

      setStep("services");
    }

    else if (option === "Our Projects") {
      botReply(
        "Here are some of our projects:\n\n" +
          projects
            .map(
              (project) =>
                `${project.name}\n${project.description}\n${project.url}`
            )
            .join("\n\n")
      );

      setStep("projects");
    }

    else if (option === "About Deliver") {
      botReply(
        "Deliver Technologies is a technology solutions company focused on helping businesses grow through digital innovation.\n\nWe build digital products, develop business websites, create mobile applications and provide technology solutions that solve real business problems."
      );

      setStep("menu");
    }

    else if (option === "Make an Enquiry") {
      setLead({
        name: "",
        phone: "",
        project: "",
      });

      botReply(
        "Excellent! We'd love to hear about your project.\n\nFirst, what is your name?"
      );

      setStep("name");
    }

    else if (option === "Talk on WhatsApp") {
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hello Deliver Technologies! I would like to make an enquiry."
      )}`;

      window.open(url, "_blank", "noopener,noreferrer");

      setStep("menu");
    }

    else if (option === "Main Menu") {
      showMenu();
    }
  };

  const handleSend = (event) => {
    event.preventDefault();

    const value = input.trim();

    if (!value) return;

    userMessage(value);
    setInput("");

    if (step === "name") {
      setLead((prev) => ({
        ...prev,
        name: value,
      }));

      botReply(
        `Nice to meet you, ${value}! What's your phone number?`
      );

      setStep("phone");
    }

    else if (step === "phone") {
      setLead((prev) => ({
        ...prev,
        phone: value,
      }));

      botReply(
        "Thanks! Now briefly describe the service or project you need."
      );

      setStep("project");
    }

    else if (step === "project") {
      setLead((prev) => ({
        ...prev,
        project: value,
      }));

      botReply(
        "Thank you! Your enquiry details are ready. Click the button below to send your enquiry directly to our WhatsApp."
      );

      setStep("complete");
    }
  };

  const sendEnquiryToWhatsApp = () => {
    const message = `Hello Deliver Technologies!

I would like to make an enquiry.

Name: ${lead.name}
Phone: ${lead.phone}
Project requirements: ${lead.project}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        className={`chatbot-toggle ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X size={25} />
        ) : (
          <MessageCircle size={25} />
        )}

        {!isOpen && (
          <span className="chatbot-notification"></span>
        )}
      </button>

      {/* Chatbot Modal */}
      {isOpen && (
        <div
          className="chatbot-overlay"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="chatbot-window"
            role="dialog"
            aria-modal="true"
            aria-label="Deliver Assistant"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}
            <div className="chatbot-header">
              <div className="chatbot-avatar">
                <Bot size={23} />
              </div>

              <div className="chatbot-header-info">
                <h3>Deliver Assistant</h3>

                <span>
                  <i></i>
                  Online · Ready to help
                </span>
              </div>

              <button
                className="chatbot-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="chatbot-messages">
              <div className="chatbot-date">
                TODAY
              </div>

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`chat-message ${message.sender}`}
                >
                  {message.sender === "bot" && (
                    <div className="message-avatar">
                      <Bot size={15} />
                    </div>
                  )}

                  <div className="message-content">
                    {message.text.split("\n").map((line, i) => (
                      <span key={i}>
                        {line.startsWith("https://") ? (
                          <a
                            href={line}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {line}
                          </a>
                        ) : (
                          line
                        )}

                        <br />
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {/* Completed Enquiry */}
              {step === "complete" && (
                <button
                  className="chatbot-whatsapp"
                  onClick={sendEnquiryToWhatsApp}
                >
                  <MessageSquare size={17} />

                  Send Enquiry on WhatsApp

                  <ArrowRight size={16} />
                </button>
              )}

              <div ref={messagesEndRef}></div>
            </div>

            {/* Quick Options */}
            <div className="chatbot-options">
              {step === "menu" &&
                [
                  "Our Services",
                  "Our Projects",
                  "About Deliver",
                  "Make an Enquiry",
                  "Talk on WhatsApp",
                ].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleOption(option)}
                  >
                    {option}
                    <ArrowRight size={14} />
                  </button>
                ))}

              {(step === "services" ||
                step === "projects") && (
                <button
                  onClick={() => handleOption("Make an Enquiry")}
                >
                  Discuss a Project
                  <ArrowRight size={14} />
                </button>
              )}

              {step !== "menu" && (
                <button
                  onClick={() => handleOption("Main Menu")}
                >
                  Main Menu
                  <ArrowRight size={14} />
                </button>
              )}
            </div>

            {/* Input */}
            {["name", "phone", "project"].includes(step) && (
              <form
                className="chatbot-input-area"
                onSubmit={handleSend}
              >
                <input
                  type="text"
                  value={input}
                  onChange={(event) =>
                    setInput(event.target.value)
                  }
                  placeholder={
                    step === "name"
                      ? "Enter your name..."
                      : step === "phone"
                      ? "Enter your phone number..."
                      : "Describe your project..."
                  }
                  autoComplete="off"
                />

                <button
                  type="submit"
                  aria-label="Send message"
                >
                  <Send size={18} />
                </button>
              </form>
            )}

            {/* Footer */}
            <div className="chatbot-footer">
              Powered by{" "}
              <strong>Deliver Technologies</strong>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;