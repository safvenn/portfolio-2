// Existing portfolio content, preserved independently of presentation.
export const projects = [
  {
    title: "RailCast",
    subtitle: "Train Arrival Delay Prediction",
    description:
      "Estimate a train's delay at an upcoming station using historical running patterns and recent live observations. A Random Forest model combines station context with previous-stop delays, served through a FastAPI web interface.",
    tools: ["Python", "FastAPI", "Scikit-Learn", "Pandas", "Git LFS"],
    link: "https://github.com/safvenn/RailCast",
    highlights: ["Station-level estimates", "Live journey context", "Sequential features"],
    example: "When will my train arrive?",
  },
  {
    title: "FacePunch Studio",
    subtitle: "Face Recognition Attendance",
    description:
      "Register a face, recognize enrolled people through a local camera, and record attendance once per day. A Streamlit dashboard brings together daily check-ins, attendance history, filters, and CSV exports with local JSON and CSV storage.",
    tools: ["Python", "OpenCV", "face_recognition", "Streamlit", "NumPy"],
    link: "https://github.com/safvenn/face_project",
    highlights: ["Face registration", "Daily check-ins", "CSV reports"],
    example: "A familiar face. A daily check-in.",
  },
  {
    title: "NexusRAG",
    subtitle: "Document Question Answering",
    description:
      "Ask a question about an uploaded PDF or CSV and inspect the passages behind the answer. NexusRAG searches a ChromaDB index, reranks candidate passages with a cross-encoder, and sends the selected context to a Groq-hosted model.",
    tools: ["Python", "FastAPI", "ChromaDB", "Sentence Transformers", "Groq"],
    link: "https://github.com/safvenn/RAG-project--1",
    highlights: ["Semantic chunking", "Two-stage retrieval", "Source citations"],
    example: "Which passage supports this answer?",
  },
  {
    title: "Expense Agent",
    subtitle: "Conversational Expense Assistant",
    description:
      "Describe a purchase in chat to record it, or ask how much you spent. The agent pauses for approval before adding, editing, or deleting expenses. PostgreSQL keeps the expense records and conversation history.",
    tools: ["Python", "FastAPI", "LangChain", "LangGraph", "PostgreSQL"],
    link: "https://github.com/safvenn/expense-Agent",
    highlights: ["Approval before changes", "Saved conversations", "Spending summaries"],
    example: "Spent ?250 on lunch",
  },
  {
    title: "CampusLoc",
    subtitle: "Indoor Positioning & Floor Analytics",
    description:
      "Use Wi-Fi signal fingerprints to estimate a person's floor inside a building. CampusLoc combines an Android scanning app, a FastAPI backend, and floor dwell-time analytics to track signed-in devices and summarize time spent on each level.",
    tools: ["Python", "FastAPI", "Scikit-Learn", "PostgreSQL", "Android"],
    link: "https://github.com/safvenn/campusloc-live",
    highlights: ["Wi-Fi fingerprints", "Floor classification", "Dwell-time analytics"],
    example: "Which floor am I on?",
  },
  {
    title: "YouTube Auto Pipeline",
    subtitle: "AI-Assisted Content Publishing",
    description:
      "Manage video uploads, Gemini-generated metadata, and scheduled YouTube and Instagram publishing from a React dashboard. A FastAPI job queue tracks processing, retries failed jobs, and archives videos to Google Drive.",
    tools: ["Python", "FastAPI", "React", "Gemini AI", "PostgreSQL", "Docker"],
    link: "https://github.com/safvenn/posting_pipeline",
    highlights: ["Scheduled publishing", "Job monitoring", "Drive archiving"],
    example: "From video upload to scheduled post.",
  },
  {
    title: "Budget Buddy",
    subtitle: "Room Expense & Bill Splitter App",
    tag: "? FULL-STACK",
    tagColor: "#ECD06F",
    description:
      "Full-stack room management and expense-tracking app. Real-time balances, custom split algorithms, friend settlements, analytics dashboard, and automated debt minimization.",
    tools: ["React", "TypeScript", "Firebase", "Tailwind CSS", "Vite"],
    link: "https://github.com/Rinshad007/room",
    liveUrl: "http://budget-buddy4.vercel.app/",
    highlights: ["Live Web App", "Realtime DB", "Debt Engine"],
    accentColor: "#ECD06F",
    image: "/project_budget_buddy.jpg",
  },
  {
    title: "Sales Analytics AI",
    subtitle: "Revenue Forecasting System",
    tag: "AI � ML � FastAPI",
    tagColor: "#FF9398",
    description:
      "Production-grade web app for sales dataset analysis, AI-powered business insights via Google Gemini, and Linear Regression revenue forecasting with FastAPI backend.",
    tools: ["Python", "FastAPI", "React", "Gemini AI", "Scikit-Learn"],
    link: "https://github.com/safvenn/SALES-ANALETCIS",
    liveUrl: null,
    highlights: ["Gemini AI Insights", "ML Forecast", "FastAPI"],
    accentColor: "#FF9398",
    image: "/project_sales_analytics.jpg",
  },
  {
    title: "Petrol Station Analytics",
    subtitle: "End-to-End Data Pipeline",
    tag: "Python � Power BI",
    tagColor: "#49C5B6",
    description:
      "150K+ transactions � ?2.15B revenue � 22M+ liters processed. Built Operations and HR Power BI dashboards from raw petrol station datasets using Python.",
    tools: ["Python", "Pandas", "NumPy", "Power BI", "Seaborn"],
    link: "https://github.com/safvenn/petrol-pumb-analysis",
    liveUrl: null,
    highlights: ["150K+ Transactions", "?2.15B Revenue", "2 Dashboards"],
    accentColor: "#49C5B6",
    image: "/project_petrol_analytics.jpg",
  },
  {
    title: "Hospital Analytics",
    subtitle: "Doctor Utilization & Cost Analysis",
    tag: "Python � SQL",
    tagColor: "#ECD06F",
    description:
      "Integrated 4 relational datasets, built a multi-table data pipeline, and executed 10+ SQL queries to extract healthcare KPIs and patient cost segments.",
    tools: ["Python", "Pandas", "MySQL", "SQLAlchemy", "Matplotlib"],
    link: "https://github.com/safvenn/hospital_Multi_table_analysis",
    liveUrl: null,
    highlights: ["4 Datasets", "10+ SQL Queries", "3 Cost Segments"],
    accentColor: "#ECD06F",
    image: "/project_hospital_analytics.jpg",
  },
];
export const experiences = [
  {
    title: "Data Science Intern",
    company: "Luminar Technolab (Kochi)",
    type: "Internship",
    dates: "June 2026 - Present",
    description:
      "Gaining hands-on experience in data science, machine learning models, exploratory data analysis, and Python data pipelines.",
    skills: ["Data Science", "Machine Learning", "Python", "EDA", "SQL"],
    cardBg: "#ECD06F",
  },
  {
    title: "Mobile App Developer Intern",
    company: "CODEEDEX TECHNOLOGIES",
    type: "Internship",
    dates: "August 2025 - February 2026",
    description:
      "Completed a 6-month internship focused on mobile app development and Firebase. Developed customized trip planning features and cloud integration.",
    skills: ["Firebase", "Mobile Apps", "Cloud Integration"],
    cardBg: "#FF9398",
  },
  {
    title: "Full-stack Developer Intern",
    company: "ICT Academy (Cyberpark Calicut)",
    type: "Internship",
    dates: "May 2025 - June 2025",
    description:
      "Worked as full-stack developer intern building web application modules and backend services at Cyberpark Calicut.",
    skills: ["Full-stack Development", "Web Applications", "Backend Services"],
    cardBg: "#49C5B6",
  },
];
export const certifications = [
  {
    title: "Google AI Essentials Specialization",
    provider: "Google / Coursera",
    year: "July 2026",
    cardBg: "#ECD06F",
    pdf: "./cert-coursera-wqg2pouipchs.pdf",
    skills: [
      "AI Tools",
      "Prompt Engineering",
      "Responsible AI",
      "Productivity",
      "AI Workflows",
    ],
    type: "certification",
  },
  {
    title: "Exploratory Data Analysis with Python and Pandas",
    provider: "Coursera",
    year: "2026",
    cardBg: "#FF9398",
    pdf: "./cert-eda-coursera.pdf",
    skills: [
      "Data Cleaning",
      "Data Transformation",
      "EDA",
      "Statistical Summaries",
    ],
    type: "certification",
  },
  {
    title: "Databases and SQL for Data Science with Python",
    provider: "IBM / Coursera",
    year: "2026",
    cardBg: "#49C5B6",
    pdf: "./cert-sql-coursera.pdf",
    skills: [
      "SQL Queries",
      "Database Management",
      "Data Retrieval",
      "Aggregations",
    ],
    type: "certification",
  },
  {
    title: "Deloitte - Data Analytics Job Simulation",
    provider: "Forage",
    year: "April 2026",
    cardBg: "#ECD06F",
    pdf: "./cert-deloitte-forage.pdf",
    skills: [
      "Data Analysis",
      "Forensic Technology",
      "Dataset Interpretation",
      "Business Insight Reporting",
    ],
    type: "simulation",
  },
  {
    title: "Tata - Data Visualization Job Simulation",
    provider: "Forage",
    year: "April 2026",
    cardBg: "#FF9398",
    pdf: "./cert-tata-forage.pdf",
    skills: [
      "Business Scenario Framing",
      "Selecting Visualization Types",
      "Creating Charts",
      "Communicating Insights",
    ],
    type: "simulation",
  },
];
export const tools = [
  {
    name: "Python",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "FastAPI",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  },
  {
    name: "n8n",
    icon: "https://cdn.simpleicons.org/n8n/EA4B71",
  },
  {
    name: "PyTorch",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
  },
  {
    name: "TensorFlow",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
  },
  {
    name: "Scikit-Learn",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Firebase",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  },
  {
    name: "Tailwind CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "Pandas",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
  },
  {
    name: "NumPy",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
  },
  {
    name: "MySQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  {
    name: "Oracle Database",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg",
  },
  {
    name: "Power BI",
    icon: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
  },
  {
    name: "Excel",
    icon: "https://img.icons8.com/color/96/microsoft-excel-2019.png",
  },
  {
    name: "AWS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  },
  {
    name: "Docker",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
];
export const interests = [
  "Data Analytics",
  "Business Intelligence",
  "Dashboard Development",
  "Data Mining",
  "Artificial Intelligence",
  "Predictive Analytics",
  "Data Visualization",
  "Business Insights",
];
export const services = [
  {
    index: "01",
    heading: "Data\nScience",
    body: "EDA, feature engineering, predictive modeling, and clear notebooks that turn messy datasets into decisions. I focus on practical models, readable analysis, and business context.",
    cta: "View data science work",
    ctaHref: "https://github.com/safvenn",
    bg: "#ECD06F",
    textColor: "#171717",
    borderColor: "#171717",
    shadowColor: "#171717",
    images: [
      {
        src: "/wib-card1-dashboard.jpg",
        alt: "Sales analytics dashboard UI",
      },
      {
        src: "/wib-card1-expense.jpg",
        alt: "Expense tracker app UI",
      },
    ],
  },
  {
    index: "02",
    heading: "Intelligent\nautomation",
    body: "n8n workflows, scheduled Python scrapers, auto-generated Power BI reports. I replace repetitive manual tasks with reliable pipelines that run at 09:00 every morning without anyone pressing a button.",
    cta: "View automation work",
    ctaHref: "https://github.com/safvenn",
    bg: "#FF9398",
    textColor: "#171717",
    borderColor: "#171717",
    shadowColor: "#171717",
    images: [
      {
        src: "/wib-card6-n8n.jpg",
        alt: "n8n workflow automation canvas",
      },
      {
        src: "/wib-card6-report.jpg",
        alt: "Auto-generated analytics report dashboard",
      },
    ],
  },
  {
    index: "03",
    heading: "Generative AI\n& LLM apps",
    body: "Prompt engineering, RAG pipelines, vector search, hallucination guardrails. I connect Gemini and OpenAI models to real data sources and wrap them in production-ready APIs - not just chat demos.",
    cta: "View AI analytics project",
    ctaHref: "https://github.com/safvenn/SALES-ANALETCIS",
    bg: "#49C5B6",
    textColor: "#171717",
    borderColor: "#171717",
    shadowColor: "#171717",
    images: [
      {
        src: "/wib-card5-ai.jpg",
        alt: "Generative AI chat interface with sales analysis",
      },
      {
        src: "/wib-card5-rag.jpg",
        alt: "RAG pipeline architecture diagram",
      },
    ],
  },
  {
    index: "04",
    heading: "Data pipelines\n& AI backends",
    body: "End-to-end: raw CSV in, FastAPI out, Gemini AI insight on top. I have processed 150 K-row datasets, built RAG pipelines, and connected ML models to production REST APIs.",
    cta: "View petrol analytics project",
    ctaHref: "https://github.com/safvenn/petrol-pumb-analysis",
    bg: "#171717",
    textColor: "#FFF8E8",
    borderColor: "#FFF8E8",
    shadowColor: "rgba(255,248,232,0.25)",
    images: [
      {
        src: "/wib-card4-api.jpg",
        alt: "FastAPI Swagger documentation",
      },
      {
        src: "/wib-card4-pipeline.jpg",
        alt: "ML data pipeline architecture",
      },
    ],
  },
  {
    index: "05",
    heading: "Data dashboards\nthat ship fast",
    body: "I build product interfaces around real data - sales analytics, expense trackers, petrol station pipelines. The emphasis is always on something a person can open on day one and immediately read.",
    cta: "View analytics project",
    ctaHref: "https://github.com/safvenn/SALES-ANALETCIS",
    bg: "#ECD06F",
    textColor: "#171717",
    borderColor: "#171717",
    shadowColor: "#171717",
    images: [
      {
        src: "/wib-card1-dashboard.jpg",
        alt: "Sales analytics dashboard UI",
      },
      {
        src: "/wib-card1-expense.jpg",
        alt: "Expense tracker app UI",
      },
    ],
  },
];
export const email = "safvankallayi7@gmail.com";
