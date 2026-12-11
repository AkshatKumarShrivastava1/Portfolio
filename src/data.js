export const profile = {
  name: 'Akshat Kumar Shrivastava',
  firstName: 'Akshat',
  roles: [
    'Full-Stack Software Engineer',
    'Django & Angular Developer',
    'AWS Serverless Builder',
    'Generative AI Engineer',
  ],
  location: 'Bengaluru, Karnataka, India',
  phone: '+91-8989433900',
  email: 'mr.akshatkumarshrivastava@gmail.com',
  linkedin: 'https://linkedin.com/in/akshat-kumar-shrivastava',
  github: 'https://github.com/AkshatKumarShrivastava1',
  leetcode: 'https://leetcode.com/u/akshatshri03',
  resume: '/Akshat_Resume.pdf',
  photo: '/profile.webp',
  summary:
    'Software Engineer with 1+ year of experience building enterprise REST APIs in Django and Angular front ends for enterprise applications used by 500+ internal users. I design event-driven serverless backends on AWS (Lambda, SQS, EventBridge) and ship Generative AI features — LLM integration, RAG and AI agents — with OpenAI, Gemini and LangChain.',
}

export const stats = [
  { value: 500, suffix: '+', label: 'Internal users served' },
  { value: 15, suffix: '+', label: 'REST APIs shipped' },
  { value: 20, suffix: '+', label: 'Reusable UI components' },
  { value: 25, suffix: '+', label: 'Bugs squashed' },
]

export const skills = [
  { group: 'Languages', icon: '⌨️', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C/C++', 'SQL'] },
  { group: 'Backend', icon: '⚙️', items: ['Django', 'Node.js', 'Express.js', 'REST API Design', 'Event-Driven Architecture', 'Serverless'] },
  { group: 'Frontend', icon: '🎨', items: ['Angular', 'React', 'Redux', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { group: 'Cloud & DevOps', icon: '☁️', items: ['AWS Lambda', 'Amazon SQS', 'Amazon EventBridge', 'Git', 'GitHub', 'Postman', 'Vercel', 'Render', 'Railway'] },
  { group: 'Databases', icon: '🗄️', items: ['MongoDB', 'MySQL'] },
  { group: 'Generative AI & LLMs', icon: '✨', items: ['LLM Integration', 'Prompt Engineering', 'OpenAI API', 'Gemini API', 'Stability AI', 'LangChain (LCEL)', 'Structured Output (Pydantic)', 'Embeddings'] },
  { group: 'RAG & Agentic AI', icon: '🤖', items: ['Retrieval-Augmented Generation', 'Chroma', 'FAISS', 'MMR / Multi-Query Retrievers', 'AI Agents', 'ReAct', 'Tool Calling'] },
  { group: 'Fundamentals', icon: '🧠', items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'Agile/Scrum'] },
]

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Cron Labs',
    client: 'Enterprise client project',
    period: 'Nov 2025 — Present',
    stack: ['Django', 'Angular', 'AWS Lambda', 'SQS', 'EventBridge'],
    points: [
      'Designed and implemented an event-driven serverless architecture using AWS Lambda, SQS and EventBridge, enabling scalable, asynchronous backend processing for a large-scale enterprise application.',
      'Developed 15+ REST APIs and backend business logic in Django, supporting 500+ internal users.',
      'Built 20+ reusable Angular UI components, improving workflow efficiency and reducing task completion time by ~30%.',
      'Delivered 10+ features and resolved 25+ bugs on schedule in Agile sprints, collaborating with a cross-functional team of 8+ engineers.',
      'Prototyped LLM-based automation (OpenAI/Gemini APIs) and agent-style tool-calling workflows to streamline QA and reduce manual review effort.',
    ],
  },
]

export const projects = [
  {
    title: 'AveryCare',
    tagline: 'AI-Powered Healthcare Platform',
    emoji: '🩺',
    gradient: 'linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)',
    stack: ['MERN', 'Redux', 'Gemini AI', 'Twilio API'],
    metric: { value: '~60%', label: 'less manual review time' },
    points: [
      'Full-stack platform that automates call scheduling with Twilio and Gemini AI, cutting manual scheduling effort by ~40%.',
      'Gemini-powered call summarization using prompt engineering.',
      'CRUD workflows for 500+ family-member & call records, plus an admin panel monitoring 100+ users.',
    ],
  },
  {
    title: 'QuickBlog',
    tagline: 'AI Blogging Platform',
    emoji: '✍️',
    gradient: 'linear-gradient(135deg, #f857a6 0%, #ff5858 100%)',
    stack: ['MERN', 'Gemini API', 'Stability AI', 'MongoDB'],
    metric: { value: '70%', label: 'faster content creation' },
    points: [
      'Full-stack AI blogging platform with an admin dashboard supporting 100+ published posts.',
      'Automated SEO content (Gemini) and blog-image generation (Stability AI), cutting production cost by ~50%.',
      'Real-time commenting system on MongoDB, boosting engagement by ~35%.',
    ],
  },
  {
    title: 'QuickGPT',
    tagline: 'AI Chat & Credits Platform',
    emoji: '💬',
    gradient: 'linear-gradient(135deg, #7c5cff 0%, #c471f5 100%)',
    stack: ['MERN', 'OpenAI API', 'Stripe', 'JWT'],
    metric: { value: '~2s', label: 'average response latency' },
    points: [
      'GenAI chat application on the OpenAI API delivering real-time responses.',
      'Stripe checkout with usage-based credit plans, validated across 100+ test transactions.',
      'Sessions secured with JWT authentication.',
    ],
  },
  {
    title: 'DocuChat',
    tagline: 'RAG Document Q&A Chatbot',
    emoji: '📄',
    gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    stack: ['Python', 'LangChain', 'Chroma', 'OpenAI / Gemini'],
    metric: { value: 'RAG', label: 'grounded answers, fewer hallucinations' },
    points: [
      'Answers questions from uploaded PDFs using loaders, recursive splitting, embeddings and a Chroma vector store.',
      'LangChain LCEL pipeline: MMR retriever → prompt template → chat model → output parser.',
      'Grounds every answer in retrieved context to reduce hallucination.',
    ],
  },
]

export const education = {
  school: 'Acropolis Institute of Technology and Research, Indore',
  degree: 'Bachelor of Technology (B.Tech) in Information Technology',
  period: '2021 — 2025',
  cgpa: '7.59 / 10',
}

export const certifications = [
  { name: 'Fundamentals of Generative AI', issuer: 'Cognizant Skillspring', date: 'Apr 2026' },
  { name: 'DBMS, Programming in Java, DSA using Java', issuer: 'NPTEL' },
  { name: 'MERN Stack', issuer: 'Apna College' },
  { name: 'JavaScript and React.js, OOPS', issuer: 'DevTown & Universal Informatics' },
]
