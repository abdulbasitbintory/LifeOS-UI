import React from "react";
import ChatBot from "react-chatbotify";
import { chatbotFlow } from "../lib/chatbotFlow";

const FinancialAssistantBot: React.FC = () => {
  return (
    <ChatBot
      settings={{
        general: {
          primaryColor: "#10b981",
          secondaryColor: "#059669",
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          embedded: true,
        },
        header: {
          title: "Financial Advisor",
          showAvatar: true,
          avatar: "/finance-bot-avatar.png",
        },
        chatHistory: {
          disabled: false,
        },
        botBubble: {
          simulateStream: false,
        },
        userBubble: {
          showAvatar: false,
        },
        footer: {
          text: "Powered by Wealth OS",
        },
      }}
      styles={{
        chatWindowStyle: {
          width: "100%",
          height: "80vh",
          borderRadius: "24px",
          background: "rgba(15, 23, 42, 0.65)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05) inset",
          overflow: "hidden",
        },
        botBubbleStyle: {
          background: "linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(16, 185, 129, 0.05) 100%)",
          color: "#6ee7b7",
          borderRadius: "20px 20px 20px 4px",
          border: "1px solid rgba(16, 185, 129, 0.3)",
          boxShadow: "0 4px 15px rgba(16, 185, 129, 0.15)",
          fontSize: "0.95rem",
          lineHeight: "1.5",
          maxWidth: "85%",
        },
        userBubbleStyle: {
          background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
          color: "#ffffff",
          borderRadius: "20px 20px 4px 20px",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow: "0 4px 15px rgba(59, 130, 246, 0.4)",
          fontSize: "0.95rem",
          lineHeight: "1.5",
          maxWidth: "85%",
        },
        chatInputAreaStyle: {
          backgroundColor: "rgba(30, 41, 59, 0.5)",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)",
          padding: "16px",
        },
        headerStyle: {
          background: "rgba(15, 23, 42, 0.8)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(16, 185, 129, 0.2)",
          padding: "20px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        },
        chatInputAreaDisabledStyle: {
          backgroundColor: "rgba(0, 0, 0, 0.2)",
          color: "#fff",
          borderRadius: "12px",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          padding: "12px 16px",
        },
        sendButtonStyle: {
          background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
          borderRadius: "10px",
          boxShadow: "0 0 15px rgba(16, 185, 129, 0.5)",
        }
      }}
      flow={chatbotFlow}
    />
  );
};

export default FinancialAssistantBot;