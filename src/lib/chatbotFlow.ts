import type { Params } from "react-chatbotify";

export const chatbotFlow = {
  start: {
    message: "Assalamualaikum! I'm your Mental Inbox Assistant. I can help you with thoughts, tasks, productivity, and mental clarity. How can I help you today?",
    path: "options",
  },
  options: {
    message: "Choose one option below:",
    options: [
      "Add a thought",
      "View tasks",
      "Productivity tips",
      "Mental wellness",
      "Energy management",
      "Life balance",
      "Exit",
    ],
    path: (params: Params) => {
      const choice = params.userInput.toLowerCase();
      if (choice.includes("thought")) return "addThought";
      if (choice.includes("task")) return "viewTasks";
      if (choice.includes("productivity")) return "productivityTips";
      if (choice.includes("wellness")) return "mentalWellness";
      if (choice.includes("energy")) return "energyManagement";
      if (choice.includes("balance")) return "lifeBalance";
      if (choice.includes("exit")) return "end";
      return "fallback";
    },
  },
  addThought: {
    message: "Sure! What's on your mind? Type your thought and I'll help you process it.",
    path: "thoughtFollowUp",
  },
  thoughtFollowUp: {
    message: (params: Params) =>
      `Got it! "${params.userInput}" has been noted. Would you like to categorize it as a task, idea, worry, or note?`,
    options: ["Task", "Idea", "Worry", "Note", "Main Menu"],
    path: (params: Params) => {
      const choice = params.userInput.toLowerCase();
      if (choice.includes("menu")) return "options";
      return "thoughtSaved";
    },
  },
  thoughtSaved: {
    message: "Perfect! Your thought has been categorized. Head to the Mental Inbox page to view and manage all your thoughts.",
    path: "continueOrExit",
  },
  viewTasks: {
    message: "You can view and manage all your tasks from the Dashboard. Here are some quick tips for task management:",
    path: "taskTips",
  },
  taskTips: {
    message: "Prioritize tasks by urgency. Use the Flow State timer for deep work. Break big tasks into smaller steps. Review your Energy Planner for best work hours.",
    options: ["Productivity tips", "Energy management", "Main Menu"],
    path: (params: Params) => {
      const choice = params.userInput.toLowerCase();
      if (choice.includes("productivity")) return "productivityTips";
      if (choice.includes("energy")) return "energyManagement";
      return "options";
    },
  },
  productivityTips: {
    message: "Here are some powerful productivity strategies.",
    path: "productivityList",
  },
  productivityList: {
    message: "Tip 1: Use the 2-minute rule — if it takes less than 2 mins, do it now. Tip 2: Time-block your calendar for deep work. Tip 3: Review your context every morning. Tip 4: Match tasks to your energy levels. Tip 5: Take breaks to maintain focus.",
    options: ["Mental wellness", "Energy management", "Main Menu"],
    path: (params: Params) => {
      const choice = params.userInput.toLowerCase();
      if (choice.includes("wellness")) return "mentalWellness";
      if (choice.includes("energy")) return "energyManagement";
      return "options";
    },
  },
  mentalWellness: {
    message: "Mental wellness is the foundation of productivity. Here are some tips:",
    path: "wellnessTips",
  },
  wellnessTips: {
    message: "Practice mindfulness for 5 mins daily. Prioritize 7-8 hours of sleep. Stay hydrated throughout the day. Take short walks between tasks. Set boundaries with screen time. Practice gratitude journaling.",
    options: ["Productivity tips", "Life balance", "Main Menu"],
    path: (params: Params) => {
      const choice = params.userInput.toLowerCase();
      if (choice.includes("productivity")) return "productivityTips";
      if (choice.includes("balance")) return "lifeBalance";
      return "options";
    },
  },
  energyManagement: {
    message: "Managing your energy is more important than managing your time. Here is how:",
    path: "energyTips",
  },
  energyTips: {
    message: "Do deep work in your peak energy hours. Eat balanced meals for sustained energy. Exercise regularly to boost mental clarity. Limit caffeine after 2pm. Use the Energy Planner page to track your levels.",
    options: ["Life balance", "Mental wellness", "Main Menu"],
    path: (params: Params) => {
      const choice = params.userInput.toLowerCase();
      if (choice.includes("balance")) return "lifeBalance";
      if (choice.includes("wellness")) return "mentalWellness";
      return "options";
    },
  },
  lifeBalance: {
    message: "Life balance is about harmony, not perfection. Here are key areas to focus on:",
    path: "balanceTips",
  },
  balanceTips: {
    message: "Family and relationships. Work and career. Health and fitness. Personal growth. Hobbies and leisure. Financial wellbeing. Visit the Life Balance page to track and improve each area.",
    options: ["Mental wellness", "Productivity tips", "Main Menu"],
    path: (params: Params) => {
      const choice = params.userInput.toLowerCase();
      if (choice.includes("wellness")) return "mentalWellness";
      if (choice.includes("productivity")) return "productivityTips";
      return "options";
    },
  },
  fallback: {
    message: "I did not quite understand that. Let me show you what I can help with:",
    path: "options",
  },
  end: {
    message: "JazakAllah Khair! Remember, small consistent steps lead to big changes. I am always here when you need me. Take care!",
  },
};