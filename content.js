// Edit this file to change everything on the site.
window.C = {
  name: "Blaise Gonsalves",
  title: "AI Engineer",
  location: "Mumbai, India",
  limit: 20, // free chat messages per visit
  bio: "I build practical AI systems that combine LLMs, retrieval and automation to solve real business problems. My focus is RAG applications, AI agents and data-driven tools built with Python, LangChain, LangGraph and vector search.",
  tags: ["Generative AI", "RAG systems", "AI agents", "LangChain", "LangGraph", "Python", "FAISS", "LLMs"],
  quote: "As Long As I Live, There Are Infinite Chances!  ~Luffy",
  links: {
    github: "https://github.com/BlaiseGonsalves93",
    social: "https://www.linkedin.com/in/blaise-gonsalves/",
    email: "blaisegonsalves2@gmail.com",
    resume: "assets/BlaiseGonsalves_Resume.pdf" 
  },
  experience: [
    {
      role: "AI Product Associate", org: "SuperHuman Race", when: "Feb 2025 – Present",
      text: "Built CSR analytics dashboards covering 100+ social projects mapped to the UN SDGs, and an LLM-backed query system that combines RAG with structured knowledge-base retrieval."
    }
  ],
  education: [
    { what: "MBA (Online)", where: "NMIMS, Mumbai", when: "2026 – Present" },
    { what: "B.E. in Artificial Intelligence and Data Science (Hons in Blockchain)", where: "Fr. Conceicao Rodrigues College of Engineering, Mumbai", when: "2021 – 2025" }
  ],
  projects: [
    {
      name: "Multi-Layer AI Support Agent",
      text: "Modular LLM support chatbot that uses embeddings and semantic search over a JSON knowledge base.",
      tech: "Python · Gemini API · FAISS",
      details: "Deployed internally at SuperHuman Race. It is company property, so the code is not public and only a high-level description can be shared."
    },
    {
      name: "Corporate Health Assessment",
      text: "Enter an NSE stock code and get an explainable financial health score drawn from financial statements, earnings calls and news.",
      tech: "LangChain · Gemini API · Playwright · FastAPI",
      details: "The aim is a score a user can understand and question, with the reasoning shown alongside the number."
    },
    {
      name: "Codefather",
      text: "A local coding agent in the style of Claude Code that runs on your own machine with no paid LLM APIs.",
      tech: "Python · Ollama · Qwen models",
      details: "In active development. It has three modes: Think (discussion only), Plan (a structured plan) and Build (works autonomously and changes files inside the chosen directory). It uses separate models for each mode and keeps each chat's context separate unless asked. The main challenge is keeping small local models on task and out of repeated read and edit loops."
    },
    {
      name: "Image-to-Text OCR Scanner",
      text: "Pipeline that extracts structured text from scanned images and document photos.",
      tech: "Python · Tesseract · OpenCV"
    },
    {
      name: "Krestal (in progress)",
      text: "A product that checks whether a company’s AI system or agent is safe to trust, with automated grading, human review, tests, attacks and reports.",
      tech: "Side project"
    }
  ],
  // Extra answers for recruiter questions
  faq: [
    { q: "What kind of work do you do?", a: "I build LLM applications: RAG systems, AI agents and backends that connect models to real data." },
    { q: "How much experience do you have?", a: "I have worked at SuperHuman Race since February 2025, building LLM-based systems alongside CSR analytics." },
    { q: "Which project best shows your RAG skills?", a: "The Multi-Layer AI Support Agent, which uses embeddings and semantic search over a structured knowledge base." },
    { q: "Which project shows your agent skills?", a: "Codefather, a local coding agent with separate Think, Plan and Build modes." },
    { q: "Can I see the code for your work projects?", a: "Company projects are private. My public work is on GitHub." },
    { q: "What are you working on now?", a: "Codefather, a local coding agent, and Krestal, a product for checking whether AI systems are safe to trust." },
    { q: "Are you studying as well?", a: "Yes, I am pursuing an online MBA through NMIMS alongside my job." }
  ],
  // [category, name, level: Learning | Comfortable | Proficient | Expert]
  skills: [
    ["AI", "Claude", "Proficient"], ["AI", "Grok", "Proficient"], ["AI", "Gemini", "Proficient"], ["AI", "LangChain", "Comfortable"], ["AI", "LangGraph", "Proficient"], ["AI", "Hugging Face", "Comfortable"], ["AI", "Ollama", "Comfortable"],
    ["Language", "Python", "Comfortable"], ["Language", "TypeScript", "Proficient"], ["Language", "R", "Comfortable"], ["Language", "HTML", "Comfortable"],
    ["Frameworks & Libraries", "FastAPI", "Comfortable"], ["Frameworks & Libraries", "Playwright", "Comfortable"], ["Frameworks & Libraries", "Streamlit", "Comfortable"],
    ["Data & Vector Search", "FAISS", "Comfortable"], ["Data & Vector Search", "ChromaDB", "Comfortable"], ["Data & Vector Search", "KB-JSON", "Comfortable"],
    ["Machine Learning & Models", "Transformers", "Comfortable"], ["Machine Learning & Models", "BERT", "Comfortable"],
    ["OCR & Computer Vision", "Tesseract OCR", "Comfortable"], ["OCR & Computer Vision", "OpenCV", "Comfortable"],
    ["Tools & Platforms", "n8n", "Proficient"], ["Tools & Platforms", "Git", "Comfortable"]
  ],
  suggestions: ["Where have you worked?", "What did you study?", "What is your tech stack?", "Which project shows your RAG skills?", "Tell me about Codefather", "What are you working on now?", "Where are you based?", "Can I see your resume?", "How can I reach you?"]
};
