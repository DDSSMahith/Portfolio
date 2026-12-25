export const profile = {
  name: 'D D S S Mahith',
  email: 'ddssmahith11@gmail.com',
  github: 'https://github.com/DDSSMahith',
  linkedin: 'https://linkedin.com/in/d-d-s-s-mahith',
  cgpa: '9.24',
  summary: 'AI and machine learning engineer working across computer vision, full-stack development and automation. My experience spans reporting tools, legal research workspaces, media verification and data pipelines, from model experiments to deployed applications.',
  experience: [
    { company: 'Indico Labs', role: 'Software Engineer Intern', date: 'Jun 2026 – Dec 2026', detail: 'Contributed to Report Builder, an Excel-to-PowerPoint reporting platform. Fixed 209 bugs, built frontend and backend features, and automated chart creation and formatting.', tools: 'JavaScript · Python · React · Node.js · AI', highlights: [
      'Contributed to Report Builder (PptxBuilder), which converts Excel tables into PowerPoint reports for market research teams.',
      'Fixed 209 bugs and maintained frontend and backend features to streamline researchers’ report-generation workflows.',
      'Implemented AI-driven components for chart creation and formatting, reducing manual work when preparing research reports.'
    ] },
    { company: 'AICOO', role: 'Full Stack Development Intern', date: 'Dec 2025 – Dec 2026', detail: 'Enhanced web features, resolved 109 visual and functional bugs, and improved routing speed by 33%.', tools: 'JavaScript · APIs · Full stack', highlights: [
      'Developed and enhanced application features across the website, working on both frontend and backend logic.',
      'Resolved 109 visual and functional bugs to improve application stability and the user experience.',
      'Optimized routing speed by 33% while assisting with UI and backend improvements.'
    ] },
    { company: 'Wise Mango Inc', role: 'AI and Automations Intern', date: 'May 2025 – Feb 2026', detail: 'Built n8n workflows to extract and filter over 50 profile details across 40,000+ potential clients. Improved lead generation efficiency by 207.3%.', tools: 'n8n · JavaScript · OpenRouter · APIs', highlights: [
      'Designed end-to-end n8n workflows for extracting more than 50 details from LinkedIn profiles.',
      'Automated extraction, filtering and analysis to identify potential clients across a dataset of 40,000+ prospects.',
      'Improved lead-generation efficiency by 207.3% and reduced repetitive manual processing.'
    ] },
    { company: 'Wonderkids', role: 'Game Design and Automations Intern', date: 'Oct 2025 – Jan 2026', detail: 'Contributed to 19 games and created 23 content generation and web scraping automations across platforms.', tools: 'n8n · HTML · CSS · Game design', highlights: [
      'Introduced and improved application features across 19 games on the platform.',
      'Created 23 automations for content generation and web scraping across multiple platforms.',
      'Helped refine UI/UX and data-generation logic through prompt engineering in n8n.'
    ] },
    { company: 'LuxuryinTaste', role: 'Backend Developer Intern', date: 'May 2025 – Jul 2025', detail: 'Built e-commerce backend features for discounts and product comparison, and logic for five mini-games. Improved data handling efficiency by 41.6%.', tools: 'React · Backend APIs · Databases', highlights: [
      'Built e-commerce backend functionality for discounts and product comparison.',
      'Implemented backend game logic for five interactive mini-games integrated into the platform.',
      'Improved data-handling efficiency by 41.6% while maintaining reliable API performance.'
    ] },
    { company: 'NullClass', role: 'Machine Learning Intern', date: 'May 2025 – Jun 2025', detail: 'Developed CNN-based facial recognition models with 93.4% accuracy, confidence metrics and early stopping.', tools: 'Python · CNN · Computer vision', highlights: [
      'Developed CNN-based facial recognition models for identity recognition, reaching 93.4% accuracy.',
      'Implemented confidence metrics and early stopping after four consecutive lower-loss checks.',
      'Validated image recognition across different image formats and resolutions.'
    ] }
  ],
  projects: [
    { name: 'VeriSight', subtitle: 'Deepfake detection & media verification', date: 'Oct – Nov 2026', category: 'Computer vision', detail: 'A full-stack media verification platform for analyzing images for AI-generation indicators.', highlights: [
      'Used a checksum-pinned Smaug classifier to detect AI-generation indicators.',
      'Added JPEG stability checks and regional brightness, texture, noise and compression maps with explanations and downloadable reports.',
      'Validated the React and TypeScript frontend and FastAPI backend with 59 automated tests and configured a Docker-based Vercel deployment.'
    ], result: '95% classifier accuracy · 59 automated tests', tools: ['React', 'TypeScript', 'FastAPI', 'Python', 'PyTorch', 'Docker', 'Vercel'], art: 'vision' },
    { name: 'LexAssist', subtitle: 'Global legal intelligence workspace', date: 'Aug – Oct 2025', category: 'AI workspace', detail: 'A jurisdiction-aware legal workspace for AI research, matter tracking, regulatory updates and analytics.', highlights: [
      'Connected OpenRouter for server-side legal research and prepared a Neon PostgreSQL data layer for matters, updates and saved research.',
      'Populated the workspace with six jurisdiction profiles, eight case briefs and eight counsel profiles with portfolio metrics.',
      'Configured deployment for Vercel and a one-command local development workflow.'
    ], result: '6 jurisdictions · 8 case briefs · 8 counsel profiles', tools: ['Next.js', 'TypeScript', 'React', 'PostgreSQL', 'OpenRouter', 'Vercel'], art: 'legal' },
    { name: 'Carbon Impact Analyser', subtitle: 'Computer vision for everyday impact', date: 'Sep – Nov 2024', category: 'Machine learning', detail: 'A MobileNetV2 transfer-learning classifier identifies everyday objects from uploaded images.', highlights: [
      'Classified more than 50 daily-use objects with a CNN-based image classification system.',
      'Integrated environmental datasets to estimate real-time carbon footprint scores.',
      'Deployed a Streamlit interface that presents results and eco-friendly alternatives.'
    ], result: '92.7% classification accuracy · 50+ objects', tools: ['TensorFlow', 'OpenCV', 'Streamlit', 'CNN'], art: 'carbon' }
  ],
  skills: [
    { name: 'AI & language models', items: 'LLM APIs, RAG, LangChain, OpenRouter, Google GenAI, AI automation, Model evaluation' },
    { name: 'Machine learning & data', items: 'Scikit-learn, NumPy, Pandas, SciPy, TensorFlow, Keras, PyTorch, Matplotlib, Plotly, spaCy, Streamlit, Neural networks, CNNs, Time series, Predictive modeling, Model optimization, Data visualization' },
    { name: 'Computer vision', items: 'OpenCV, MediaPipe, Ultralytics YOLO, Facial recognition, Image classification, Deepfake analysis, Media analysis' },
    { name: 'Programming languages', items: 'Python, JavaScript, TypeScript, Java, SQL, C#, HTML5, CSS3' },
    { name: 'Web & mobile', items: 'React, Next.js, Vue, React Native, Expo, Vite, Tailwind CSS, React Router, Streamlit' },
    { name: 'Backend & data', items: 'Node.js, Express, FastAPI, Django REST, REST APIs, PostgreSQL, Neon, MySQL, MongoDB, Supabase, Drizzle ORM' },
    { name: 'Cloud & developer tools', items: 'AWS, Docker, Vercel, Heroku, Railway, Git, GitHub' },
    { name: 'Automation & game development', items: 'n8n, Make, Apify, Unity' }
  ],
  achievements: [
    'Research and Development Head, Science Club, Woxsen University — led project planning and technical reviews.',
    'Smart India Hackathon 2025, Round 2 — shortlisted for an ML-based water quality monitoring system.',
    'Co-founder, Omnicore Inc — software solutions across AI, automation and web development.'
  ],
  certifications: ['Introduction to Java · LearnQuest', 'Probability & Statistics for ML & DS · DeepLearning.AI', 'Data Structures · UC San Diego', 'Database Management Essentials · University of Colorado System', 'Python Programming Essentials · Rice University'],
  languages: ['English (Fluent)', 'Telugu (Fluent)', 'Hindi (Intermediate)', 'Spanish (Beginner)']
};
