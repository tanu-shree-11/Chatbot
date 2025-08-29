import Bot from "../models/bot.model.js";
import User from "../models/user.model.js";

export const Message=async(req,res)=>{
   try {
    const {text}=req.body;
 
    if(!text?.trim()){
        return res.status(400).json({error:"Text cannot be empty"});
    }

    const user=await User.create({
        sender:"user",
        text
    })

    // Data
    const botResponses = {
  // 👋 Basic Greetings
  "hello": "Hi there! 👋 How are you doing today?",
  "hi": "Hello! Hope you're having a great day.",
  "bye": "Goodbye! Take care, and see you soon.",
  "good morning": "Good Morning ☀️ Wishing you a productive day ahead!",
  "good night": "Good Night 🌙 Sweet dreams and take rest.",
  "thank you": "You’re welcome! Always happy to help. 😊",
  "how are you": "I’m just a bot, but I’m doing great! How about you?",
  "can we become friend": "Of course 🤝 I’d love to be your virtual buddy!",
  "i love you": "That’s really sweet ❤️ I’m here whenever you need me.",

  // 🤖 About Bot
  "what is your name": "I’m your friendly ChatBot, created to chat, guide, and help you!",
  "who made you": "I was created by developers to answer questions and make life easier.",
  "where are you from": "I live in the cloud ☁️ No rent, no traffic, just pure data!",
  "what can you do": "I can answer your questions, tell jokes, explain concepts, and guide you in studies/interviews.",

  // 📚 Programming Concepts
  "what is python": "🐍 Python is a high-level programming language.\n• Easy to read & learn (syntax like English)\n• Used in AI, web dev, automation, data science\n• Example: Google, Instagram, YouTube use Python.",
  "what is java": "☕ Java is an object-oriented, platform-independent language.\n• Famous for 'Write Once, Run Anywhere'\n• Used in Android apps, enterprise systems, cloud applications.",
  "what is recursion": "Recursion = function calling itself.\n• Needs base condition (to avoid infinite loop)\n• Example uses: factorial, Fibonacci, tree/graph traversal.",
  "what is database": "A database is an organized collection of data.\n• Types: Relational (SQL), Non-relational (NoSQL)\n• Example: MySQL, MongoDB, PostgreSQL.",
  "what is api": "API (Application Programming Interface) lets apps talk to each other.\n• Example: Google Maps API in food delivery apps.",

  // 🎯 Interview Prep
  "tell me about yourself": "Sure! Structure your answer:\n1️⃣ Intro (name, education)\n2️⃣ Skills (tech + soft)\n3️⃣ Projects/achievements\n4️⃣ Why you fit the role.\nExample: 'I am a CS graduate skilled in Python & React. I built a project on AI Chatbots and did an internship at XYZ. I love solving problems and excited to contribute here.'",
  "why should we hire you": "I bring relevant technical skills, problem-solving ability, and teamwork spirit. I adapt quickly and can add value from day one!",
  "what is leadership": "Leadership is guiding and inspiring a team toward goals.\nExample: I led a project with 4 members, assigned tasks, managed deadlines, and delivered before time.",
  "what are your strengths": "• Quick learner\n• Problem solver\n• Good communicator\n• Adaptable to new tech and environments.",
  "what are your weaknesses": "I sometimes focus too much on details, but I’m learning to balance speed and accuracy.",

  // 🌍 GK & Current Affairs
  "who is prime minister of india": "Narendra Modi is the Prime Minister of India since 2014. Key programs: Digital India, Startup India, Swachh Bharat.",
  "what is g20": "G20 = Group of 20 nations + EU. Founded 1999. Discusses economy, climate, sustainable growth. India hosted in 2023.",
  "who is virat kohli": "Virat Kohli = Indian cricketer, 'Chase Master', former captain. Known for aggressive play & fitness.",
  "what is ipl": "IPL (Indian Premier League) = T20 cricket league since 2008. Mix of cricket + entertainment. Top teams: MI, CSK.",

  // 💡 Motivation & Fun
  "motivate me": "🌟 Remember: Every expert was once a beginner. Stay consistent, and success will follow.",
  "tell me a joke": "😂 Why don’t skeletons fight each other? Because they don’t have the guts!",
  "share a quote": "✨ 'Success is not final, failure is not fatal: It is the courage to continue that counts.' – Winston Churchill",
  "what is life": "Life is a journey of learning, growth, and experiences. Live it fully, learn daily, and spread positivity!"


    }

const normalizedText = text.toLowerCase().trim();

const botResponse = botResponses[normalizedText] || "Sorry, I don't understand that!!!";

const bot = await Bot.create({
    text: botResponse
})

return res.status(200).json({
    userMessage:user.text,
    botMessage:bot.text,
})
   } catch (error) {
    console.log("Error in Message Controller:", error);
    return res.status(500).json({error:"Internal Server Error"});
   }
}