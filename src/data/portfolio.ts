export interface Certification {
  name: string;
  issuer: string;
  date: string;
  license: string;
  url: string;
  domain: "ai" | "microsoft" | "finance" | "data" | "consulting" | "prompt";
  isNew?: boolean;
}

export interface Post {
  date: string;
  title: string;
  excerpt: string;
  tags: string[];
  url: string;
  ctaLabel?: string;
}

export const profile = {
  name: "Rajat Karnani",
  shortName: "Rajat",
  location: "Kolkata, India",
  email: "rajatkarnani2@gmail.com",
  linkedin: "https://www.linkedin.com/in/rajat-karnani-056569359",
  instagram: "https://www.instagram.com/rajatkarnani2/",
  github: "https://github.com/rajatkarnani2-commits",
  tagline: "Aspiring Actuary · AI & Tech Builder · Data Explorer · Digital Creator — turning 150+ AI tools and analytical rigor into real shipped apps, games, and web platforms.",
  headline: "AI & Technology Builder | Data & Analytics Explorer | 150+ AI Tools | 37 Certifications | Apps • Games • Websites | Aspiring Actuary",
  stats: [
    { value: "150+", label: "AI Tools Explored" },
    { value: "37", label: "Certifications" },
    { value: "18", label: "Shipped Projects" },
    { value: "50", label: "LinkedIn Skills" },
  ],
};

export const experience = [
  {
    title: "Human Resource & Operations Intern",
    place: "Actuators Educational Institute · India",
    period: "Jul 2026 – Aug 2026",
    text: "Executed targeted market mapping and contact discovery to build B2B client pipelines for the business development team. Using advanced Boolean search and data mining techniques, identified and profiled key corporate decision-makers (HR Heads, Talent Acquisition Leads) at firms actively hiring across CA, CFA, FRM, Actuarial, and Data Analytics — maintaining structured Excel lead databases tracking real-time hiring signals."
  },
  {
    title: "AI & Independent Product Builder",
    place: "Self-Directed · Kolkata, India",
    period: "2021 – Present",
    text: "Built and shipped 18 digital products — including ActuArena (IAI/IFoA mock test arena), SplitSnap (group expense & route splitter), Strike It (online multiplayer game), the Varsha Impex wholesale e-commerce platform, a B2B Android catalog app, Mentor 2.0, AI Accountability Coach (Sincerity), Track-It, and more — using AI-assisted development, iterative prompt engineering, and Firebase/web deployment."
  }
];

export const education = [
  {
    title: "Bachelor of Commerce (Hons)",
    place: "The Bhawanipur Education Society College · Kolkata",
    period: "Aug 2025 – Aug 2029",
    text: "Specializing in Accounting & Finance while actively participating in the Art In Me Collective. Exploring how AI, data analytics, and software can modernize finance, risk management, and entrepreneurship."
  },
  {
    title: "Student Member · ACET Cleared (Score: 71)",
    place: "Institute of Actuaries of India (IAI)",
    period: "2025 – Present",
    text: "Cleared the Actuarial Common Entrance Test (ACET) with a score of 71 and currently preparing for CM1 (Actuarial Mathematics). Participated in the 2026 SOA Student Case Study Challenge and the Indian Actuarial Conclave (Aug 2026)."
  },
  {
    title: "Schooling & BCOM (XI–XII)",
    place: "Birla High School · Kolkata",
    period: "Jan 2012 – Jan 2025",
    text: "Progressed from the Art & Craft Club (Grades 1–5) to advanced canvas painting in Art ACMD (Grades 6–12), representing the school at Xuberance '23, Chrysalis '23, and a state-level Times of India event. Spent 3 years in the Robotics Club and competed in Inter-House Elocution, football, and cricket."
  }
];

export const skillGroups = [
  {
    label: "AI & Prompt Engineering",
    skills: ["Artificial Intelligence (AI)", "Generative AI", "AI Agents", "Prompt Engineering", "Large Language Models (LLM)", "Natural Language Processing (NLP)", "ChatGPT", "AI Fluency", "AI for Business"]
  },
  {
    label: "Data & Market Research",
    skills: ["Data Science", "Data Analytics", "Data Analysis", "Data Mining", "Data Cleaning", "Data Extraction", "Data Interpretation", "Data Management", "Market Mapping", "Competitive Intelligence", "Information Retrieval", "Microsoft Excel", "Google Workspace"]
  },
  {
    label: "Finance & Actuarial",
    skills: ["Actuarial Science", "Risk Analysis", "Financial Modeling", "Business Analysis", "NSE", "Technology Consulting", "Proposal Generation", "Technical Reports"]
  },
  {
    label: "Web, Mobile & Cloud",
    skills: ["Web Development", "Mobile Application Development", "Amazon Web Services (AWS)", "Microsoft Azure", "Cybersecurity", "Microsoft Security"]
  },
  {
    label: "Sourcing & Operations",
    skills: ["Lead Generation", "Linkedin Sourcing", "Contact Discovery", "Talent Sourcing", "Critical Thinking", "Education", "Job Simulation"]
  },
  {
    label: "Creative & Design",
    skills: ["Digital Art", "Digital Illustration", "Digital Painting", "Logo Design", "Canva", "Image Editing", "Image Analysis"]
  }
];

export const services = [
  {
    title: "AI-Assisted Web & App Building",
    text: "From wholesale e-commerce platforms (Varsha Impex) to Android APKs and PWAs — turning ideas into shipped, working products through iterative prompt engineering, Firebase, and modern web stacks."
  },
  {
    title: "Data Research & Market Mapping",
    text: "Targeted B2B market mapping, Boolean contact discovery, lead enrichment, and structured Excel/Google Workspace databases built with analytical precision."
  },
  {
    title: "AI Workflows & Tooling",
    text: "Hands-on fluency across 150+ AI tools covering generative media, coding assistants, research automation, productivity agents, and custom prompt workflows."
  },
  {
    title: "Digital Art & Brand Visuals",
    text: "Logo design, vintage/editorial illustrations, Canva brand systems, and AI-assisted cinematic short-form visual storytelling."
  }
];

export const faq = [
  {
    title: "What is AI-assisted development?",
    text: "It's my core building methodology: conceiving the product architecture, breaking down edge cases, directing AI coding/design tools through iterative prompt engineering, testing relentlessly, and shipping real live URLs and Android APKs."
  },
  {
    title: "Are you open to internships or collaborations?",
    text: "Yes! I'm open to AI product collaborations, freelance web or mobile builds, data & analytics projects, and market research & operations internships. Please note I am currently not open to actuarial roles."
  },
  {
    title: "How do actuarial studies fit with building apps?",
    text: "Both rely on structured thinking, modeling edge cases, and clear trade-offs. Preparing for IAI exams sharpens my quantitative rigor, while shipping real tools forces practical execution."
  },
  {
    title: "Do you work remotely?",
    text: "Definitely. I'm based in Kolkata, India, and collaborate smoothly over email, LinkedIn, GitHub, and async/video calls with teams anywhere."
  }
];

export const posts: Post[] = [
  {
    date: "Latest · Dec 2026",
    title: "ActuArena — Zero-Upload AI Mock Test Arena for IAI & IFoA",
    excerpt: "Built a free AI mock test arena tailored for IAI (India) and IFoA (UK) candidates across CM1, CM2, CS1, CS2, CB1, and CB2 — featuring strict 2025 Red Edition table isolation, realistic exam clock pacing (~2.25 mins/mark), auto-submit timer, deterministic sign-strict grading, and post-submit KaTeX derivations.",
    tags: ["#ActuArena", "#IAI", "#IFoA", "#EdTech", "#BuildInPublic"],
    url: "https://actuarena.pages.dev/",
    ctaLabel: "Try ActuArena →"
  },
  {
    date: "Nov 2026",
    title: "SplitSnap — Fair-Share Group Expense & Route Splitter",
    excerpt: "Shipped a cross-platform expense & multi-stop cab splitter (Web PWA, Android, Windows) with an integer-paise math engine (Largest Remainder rounding down to ₹0.01), leg-by-leg route splits, AI receipt OCR, Hinglish voice commands, trip ledger debt simplification, capped gift pools, and dynamic UPI QR stubs.",
    tags: ["#SplitSnap", "#React", "#TypeScript", "#Fintech", "#BuildInPublic"],
    url: "https://splitsnapp.pages.dev/",
    ctaLabel: "Open SplitSnap →"
  },
  {
    date: "Nov 2026",
    title: "CM1 Journey & Mentorship at Actuators Educational Institute",
    excerpt: "A gratitude note for Praveen Patwari Sir and Actuators Educational Institute — turning intimidating Life Assurance and Annuity formulas into intuitive fundamentals, plus unforgettable CM1 marathon memories in Kolkata. (3,405 impressions)",
    tags: ["#CM1", "#ActuarialScience", "#Mentorship", "#LearnBeyondFormulas"],
    url: "https://www.linkedin.com/in/rajat-karnani-056569359",
    ctaLabel: "View on LinkedIn →"
  },
  {
    date: "Nov 2026",
    title: "Strike It — Real-Time Online Multiplayer Tic-Tac-Toe",
    excerpt: "Upgraded offline Tic-Tac-Toe into real-time cross-device multiplayer with instant 4-character room codes, local pass-and-play, customizable win targets (3, 5, 10, 15), match history, and a sleek dark-mode Android UI.",
    tags: ["#IndieGameDev", "#AndroidDev", "#Multiplayer", "#BuildInPublic"],
    url: "https://drive.google.com/file/d/1cPfTcd0WixnVQAf7MDL5XMfuowgUvlrB/view",
    ctaLabel: "Download APK →"
  },
  {
    date: "Nov 2026",
    title: "CM1 Notes — First 20 Chapters (Word Typing Format)",
    excerpt: "Compiled simplified CM1 study notes covering the first 20 chapters — formulas, intuitive interpretations, and notation aligned with CM1A Word-document exam typing standards. Reached 6,042 impressions and 92 comments from fellow students!",
    tags: ["#CM1", "#IAI", "#Notes"],
    url: "https://www.linkedin.com/in/rajat-karnani-056569359",
    ctaLabel: "View on LinkedIn →"
  },
  {
    date: "Nov 2026",
    title: "Preparing for CM1 Again — Learning Conceptually with AI",
    excerpt: "After missing the May attempt, shifted from memorizing formulas to understanding the WHY behind every concept — using AI analogies, first-principles breakdowns, and past-year papers one concept at a time. (3,292 impressions)",
    tags: ["#CM1", "#ActuarialScience", "#AIinEducation", "#ConceptualLearning"],
    url: "https://www.linkedin.com/in/rajat-karnani-056569359",
    ctaLabel: "View on LinkedIn →"
  },
  {
    date: "Aug 2026",
    title: "Indian Actuarial Conclave 2026 — Kolkata Edition",
    excerpt: "Wrapped up an energizing day connecting, collaborating, and exchanging ideas with actuarial students and risk professionals in Kolkata — grateful to the organizing team for a seamless event. (1,806 impressions)",
    tags: ["#IAC2026", "#ActuarialCommunity", "#Networking", "#ActuatorsKolkata"],
    url: "https://www.linkedin.com/in/rajat-karnani-056569359",
    ctaLabel: "View on LinkedIn →"
  },
  {
    date: "Jul 2026",
    title: "Mentor 2.0 — Adaptive AI Learning Level Adapter",
    excerpt: "Instead of typing 'explain like I'm 5' every prompt, pick your learning level (Age 1–20) once and ask anything across Medicine, Actuarial Science, Engineering, Law, Physics, and Programming — AI adapts its depth automatically.",
    tags: ["#AI", "#EdTech", "#Android", "#BuildInPublic"],
    url: "https://lnkd.in/dmwUP2gi",
    ctaLabel: "Download APK →"
  },
  {
    date: "Jul 2026",
    title: "Gemini Certified Student — Google for Education",
    excerpt: "Earned the Gemini Certified University Student credential from Google for Education, reinforcing hands-on fluency with Google AI tools and continuous learning.",
    tags: ["#GoogleAI", "#Gemini", "#GoogleForEducation", "#Certification"],
    url: "https://edu.google.accredible.com/2e81ab7e-a1d9-4a8a-9633-6aa9f6c00caa",
    ctaLabel: "Verify Credential →"
  },
  {
    date: "Jul 2026",
    title: "AI Accountability Coach — Major Update",
    excerpt: "Stop swiping away missed tasks. When you miss a deadline, the built-in AI intercepts it, asks why, and reschedules intelligently — now with one-click sincerity insights, AI monthly discipline battles, and custom cartoon animal avatars.",
    tags: ["#Productivity", "#AI", "#AndroidDev", "#GeminiAI"],
    url: "https://lnkd.in/d8MJaHaf",
    ctaLabel: "Download APK →"
  },
  {
    date: "Jun 2026",
    title: "AWS Certified — Foundations of Prompt Engineering",
    excerpt: "Completed AWS Foundations of Prompt Engineering, sharpening strategic prompt design techniques to improve accuracy, structure, and creativity in AI-driven workflows.",
    tags: ["#AWS", "#ArtificialIntelligence", "#PromptEngineering", "#TechInnovation"],
    url: "https://www.linkedin.com/in/rajat-karnani-056569359",
    ctaLabel: "View on LinkedIn →"
  },
  {
    date: "Jun 2026",
    title: "Portfolio Launch — Bridging Risk Analysis & AI Agents",
    excerpt: "Launched my living portfolio combining Actuarial Science, AI-Assisted Development, and Digital Creation — showcasing shipped apps, games, websites, and domain-organized certifications built with AI as a force multiplier.",
    tags: ["#ActuarialScience", "#AI", "#WebDevelopment", "#PortfolioLaunch"],
    url: "https://lnkd.in/dFdvB7Bj",
    ctaLabel: "View Post →"
  },
  {
    date: "Jun 10, 2026",
    title: "Reflex RGB — A Fast-Paced Reflex Game",
    excerpt: "Built a 15-second color-word reflex challenge with global leaderboard, Firebase auth, and Firestore real-time sync. Deployed as a PWA for seamless updates.",
    tags: ["#ReflexRGB", "#Firebase", "#PWA"],
    url: "https://lnkd.in/dgYZeJHi",
    ctaLabel: "Read on LinkedIn →"
  },
  {
    date: "Jun 7, 2026",
    title: "From CM1 Preparation to Building a Digital Platform",
    excerpt: "How actuarial exam prep and building a wholesale e-commerce platform for Varsha Impex ended up being the same kind of problem — just different tools.",
    tags: ["#ActuarialScience", "#WebDev"],
    url: "https://lnkd.in/dq_JV5XA",
    ctaLabel: "Read on LinkedIn →"
  },
  {
    date: "May 30, 2026",
    title: "Typing Traffic Race — A Personal Game Dev Project",
    excerpt: "Speed typing meets a racing game. Every obstacle car is labeled with a word — type it to dodge. Built solo through relentless iteration and precise AI prompting.",
    tags: ["#GameDev", "#PromptEngineering"],
    url: "https://www.linkedin.com/in/rajat-karnani-056569359",
    ctaLabel: "View on LinkedIn →"
  },
  {
    date: "May 17, 2026",
    title: "SOAR — AI for Educators Assessment Completion",
    excerpt: "Completed NSQF Level 6 certification from NCVET / Ministry of Skill Development. 10 hours, 1.5 credits, practical AI tools for modern educational environments.",
    tags: ["#AI", "#Education", "#NCVET"],
    url: "https://www.linkedin.com/in/rajat-karnani-056569359",
    ctaLabel: "View on LinkedIn →"
  },
  {
    date: "Apr 9, 2026",
    title: "Cleared ACET — Institute of Actuaries of India",
    excerpt: "Cleared the Actuarial Common Entrance Test (ACET) with a score of 71 — a proud first step into the actuarial profession and risk modeling.",
    tags: ["#ACET", "#IAI", "#ActuarialScience"],
    url: "https://www.linkedin.com/in/rajat-karnani-056569359",
    ctaLabel: "View on LinkedIn →"
  },
  {
    date: "Apr 2026",
    title: "AI Cinematic Showcase: Visions & Narratives",
    excerpt: "AI-generated short-form videos exploring technology, human emotion, and immersive storytelling. From future-forward landscapes to emotional narratives like '4:12.'",
    tags: ["#AIVideo", "#CinematicAI", "#ContentCreation"],
    url: "https://lnkd.in/gVqB7vJr",
    ctaLabel: "Read on LinkedIn →"
  },
  {
    date: "2026",
    title: "Neon Nexus & Z-Grid: Two Mobile Games Live",
    excerpt: "Shipped two Android games in one sprint: a neon Tic-Tac-Toe remake and a polished 2048 puzzle. Both built AI-assisted, both available on Android now.",
    tags: ["#GameDev", "#NeonNexus", "#ZGrid"],
    url: "https://lnkd.in/gQuY25b7",
    ctaLabel: "Read on LinkedIn →"
  },
  {
    date: "2026",
    title: "Level Up with MathDash!",
    excerpt: "Mental math training app with customizable difficulty, operation selection, speed tracking, and improvement charts. Built entirely through prompt engineering.",
    tags: ["#MathDash", "#MentalMath", "#MobileApp"],
    url: "https://lnkd.in/gwSX79dZ",
    ctaLabel: "Read on LinkedIn →"
  },
  {
    date: "2026",
    title: "Two Problems, Two Apps: Varsha Impex & Track-It",
    excerpt: "Built a B2B catalog app for Varsha Impex and a calorie tracker (Track-It) with 150+ Indian food items. Two real problems, two AI-assisted solutions.",
    tags: ["#B2B", "#HealthTech", "#AIAssistedDev"],
    url: "https://lnkd.in/gNVPnHHR",
    ctaLabel: "Read on LinkedIn →"
  }
];

export const certifications: Certification[] = [
  {
    "name": "Indian Actuarial Conclave \u2013 Certificate of Participation",
    "issuer": "Indian Actuarial Conclave (IAC)",
    "date": "Aug 2026",
    "license": "",
    "url": "",
    "domain": "finance",
    "isNew": false
  },
  {
    "name": "Gemini Certified University Student",
    "issuer": "Google for Education",
    "date": "Jul 2026 \u2013 Jul 2029",
    "license": "189160004",
    "url": "https://edu.google.accredible.com/2e81ab7e-a1d9-4a8a-9633-6aa9f6c00caa",
    "domain": "ai",
    "isNew": false
  },
  {
    "name": "Foundations of Prompt Engineering",
    "issuer": "Amazon Web Services (AWS)",
    "date": "Jun 2026",
    "license": "1f1232d0-5a8a-4d37-95da-a5c2817b5c72",
    "url": "",
    "domain": "prompt",
    "isNew": true
  },
  {
    "name": "AI in Action Job Simulation",
    "issuer": "Forage",
    "date": "May 2026",
    "license": "69db377f0cf78092643fd002",
    "url": "https://theforage.com",
    "domain": "prompt",
    "isNew": false
  },
  {
    "name": "GenAI for Proposal Generation Job Simulation",
    "issuer": "Forage",
    "date": "May 2026",
    "license": "69db377f0cf78092643fd002",
    "url": "https://theforage.com",
    "domain": "consulting",
    "isNew": false
  },
  {
    "name": "GenAI Job Simulation",
    "issuer": "Forage",
    "date": "May 2026",
    "license": "69db377f0cf78092643fd002",
    "url": "https://theforage.com",
    "domain": "consulting",
    "isNew": false
  },
  {
    "name": "Introduction to Modern AI",
    "issuer": "Cisco Networking Academy",
    "date": "May 2026",
    "license": "d41eff13-dedb-4f78-a020-bf8299c9a41c",
    "url": "https://www.credly.com/badges/e6e971ff-c3de-47a9-8406-18b8025c71b4/linked_in_profile",
    "domain": "ai",
    "isNew": false
  },
  {
    "name": "Accenture Australia - Technology Consulting Job Simulation",
    "issuer": "Forage",
    "date": "May 2026",
    "license": "hEjKCrEkiDiSzHwRE",
    "url": "https://www.theforage.com/completion-certificates/DMrpG9KbbePZxGfSN/AMZXXaKrixhEK2T72_DMrpG9KbbePZxGfSN_69db377f0cf78092643fd002_1777986084138_completion_certificate.pdf",
    "domain": "consulting",
    "isNew": false
  },
  {
    "name": "MASTER CHATGPT",
    "issuer": "UniAthena",
    "date": "May 2026",
    "license": "5964-0649-2523",
    "url": "https://uniathena.com",
    "domain": "ai",
    "isNew": false
  },
  {
    "name": "Work Smarter with AI using Microsoft Copilot",
    "issuer": "Microsoft",
    "date": "May 2026",
    "license": "",
    "url": "https://learn.microsoft.com/api/achievements/share/en-us/RajatKarnani-4338/VSEKQE9M?sharingId=79C9E66F76B65BA7",
    "domain": "microsoft",
    "isNew": false
  },
  {
    "name": "Microsoft 365 : Copilot Chat Explorer",
    "issuer": "Microsoft",
    "date": "May 2026",
    "license": "",
    "url": "https://learn.microsoft.com/api/achievements/share/en-us/RajatKarnani-4338/WMXRWKXN?sharingId=79C9E66F76B65BA7",
    "domain": "microsoft",
    "isNew": false
  },
  {
    "name": "Transform your everyday work with agents",
    "issuer": "Microsoft",
    "date": "May 2026",
    "license": "",
    "url": "https://learn.microsoft.com/api/achievements/share/en-us/RajatKarnani-4338/WMXAF9ZN?sharingId=79C9E66F76B65BA7",
    "domain": "microsoft",
    "isNew": false
  },
  {
    "name": "Develop computer vision solutions in Azure",
    "issuer": "Microsoft",
    "date": "May 2026",
    "license": "",
    "url": "https://learn.microsoft.com/api/achievements/share/en-us/RajatKarnani-4338/AB2QPGD7?sharingId=79C9E66F76B65BA7",
    "domain": "microsoft",
    "isNew": false
  },
  {
    "name": "Learn more on the AI concepts",
    "issuer": "Microsoft",
    "date": "May 2026",
    "license": "",
    "url": "https://learn.microsoft.com/api/achievements/share/en-us/RajatKarnani-4338/WMXAAB8N?sharingId=79C9E66F76B65BA7",
    "domain": "microsoft",
    "isNew": false
  },
  {
    "name": "Explore AI basics and Generative AI",
    "issuer": "Microsoft",
    "date": "May 2026",
    "license": "",
    "url": "https://learn.microsoft.com/api/achievements/share/en-us/RajatKarnani-4338/AB2Q2W87?sharingId=79C9E66F76B65BA7",
    "domain": "microsoft",
    "isNew": false
  },
  {
    "name": "Introduction to Microsoft security solutions",
    "issuer": "Microsoft",
    "date": "May 2026",
    "license": "",
    "url": "https://learn.microsoft.com/api/achievements/share/en-us/RajatKarnani-4338/FERZPJRX?sharingId=79C9E66F76B65BA7",
    "domain": "microsoft",
    "isNew": false
  },
  {
    "name": "Introduction to security, compliance, and identity concepts",
    "issuer": "Microsoft",
    "date": "May 2026",
    "license": "",
    "url": "https://learn.microsoft.com/api/achievements/share/en-us/RajatKarnani-4338/8VFR2VEW?sharingId=79C9E66F76B65BA7",
    "domain": "microsoft",
    "isNew": false
  },
  {
    "name": "Describe the concepts of cybersecurity",
    "issuer": "Microsoft",
    "date": "May 2026",
    "license": "",
    "url": "https://learn.microsoft.com/api/achievements/share/en-us/RajatKarnani-4338/Y47VE97R?sharingId=79C9E66F76B65BA7",
    "domain": "microsoft",
    "isNew": false
  },
  {
    "name": "Elements of AI",
    "issuer": "University of Helsinki",
    "date": "May 2026",
    "license": "bururhjb8a",
    "url": "https://certificates.mooc.fi/validate/bururhjb8a",
    "domain": "ai",
    "isNew": false
  },
  {
    "name": "AI and Career Empowerment",
    "issuer": "Univ. of Maryland",
    "date": "May 2026",
    "license": "",
    "url": "",
    "domain": "ai",
    "isNew": false
  },
  {
    "name": "Fundamentals of Agents (Hugging Face)",
    "issuer": "Hugging Face",
    "date": "May 2026",
    "license": "",
    "url": "",
    "domain": "ai",
    "isNew": false
  },
  {
    "name": "SOAR - AI for Educators",
    "issuer": "NCVET / Govt. of India",
    "date": "May 2026",
    "license": "2026041219055712-170209",
    "url": "",
    "domain": "ai",
    "isNew": false
  },
  {
    "name": "Google Analytics Certification",
    "issuer": "Skillshop",
    "date": "Apr 2026 \u2013 Apr 2027",
    "license": "179474588",
    "url": "https://skillshop.credential.net/0de65bdc-fbce-4044-90b6-ad988f063fb2",
    "domain": "data",
    "isNew": false
  },
  {
    "name": "AI-Powered Shopping ads Certification",
    "issuer": "Skillshop",
    "date": "Apr 2026 \u2013 Apr 2027",
    "license": "179467175",
    "url": "https://skillshop.credential.net/d1622def-426b-4ae6-8483-abf665dc7c2c",
    "domain": "data",
    "isNew": false
  },
  {
    "name": "AI Fluency: Framework & Foundations",
    "issuer": "Anthropic Education",
    "date": "Apr 2026",
    "license": "",
    "url": "https://verify.skilljar.com/c/39o22rzwdsuy",
    "domain": "ai",
    "isNew": false
  },
  {
    "name": "AI Capabilities and Limitations",
    "issuer": "Anthropic Education",
    "date": "Apr 2026",
    "license": "",
    "url": "https://verify.skilljar.com/c/i39h6zhov7dp",
    "domain": "ai",
    "isNew": false
  },
  {
    "name": "Critical Thinking in the AI Era",
    "issuer": "HP LIFE",
    "date": "Apr 2026",
    "license": "9061eacd-1ee5-43dd-8a01-d80f413b48c9",
    "url": "https://www.life-global.org/dashboard?page=1&traineeStatus=finished",
    "domain": "ai",
    "isNew": false
  },
  {
    "name": "Prompt Engineering for Everyone",
    "issuer": "Cognitive Class / IBM",
    "date": "Apr 2026",
    "license": "450a9eb1d38c4f6ab0d24a93a5fea252",
    "url": "https://courses.cognitiveclass.ai/certificates/450a9eb1d38c4f6ab0d24a93a5fea252",
    "domain": "prompt",
    "isNew": false
  },
  {
    "name": "Tata - GenAI Powered Data Analytics Job Simulation",
    "issuer": "Forage",
    "date": "Apr 2026",
    "license": "DFFJvHrYpiQdPPGTs",
    "url": "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_69db377f0cf78092643fd002_1776592519606_completion_certificate.pdf",
    "domain": "data",
    "isNew": false
  },
  {
    "name": "Deloitte Australia - Data Analytics Job Simulation",
    "issuer": "Forage",
    "date": "Apr 2026",
    "license": "zhaZTyuZwFPmcMpMf",
    "url": "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_69db377f0cf78092643fd002_1776594512749_completion_certificate.pdf",
    "domain": "data",
    "isNew": false
  },
  {
    "name": "AI For Business Professionals",
    "issuer": "HP LIFE",
    "date": "Apr 2026",
    "license": "66def886-d48d-4165-b606-725abb36ef06",
    "url": "https://www.life-global.org/dashboard?page=1&traineeStatus=finished",
    "domain": "ai",
    "isNew": false
  },
  {
    "name": "Data Science & Analytics",
    "issuer": "HP LIFE",
    "date": "Apr 2026",
    "license": "db4dcd34-d1ba-40ab-adb4-4a747c3f4362",
    "url": "https://www.life-global.org/dashboard?page=1&traineeStatus=finished",
    "domain": "data",
    "isNew": false
  },
  {
    "name": "PNC - Professionalism & Power Skills Job Simulation",
    "issuer": "Forage",
    "date": "Apr 2026",
    "license": "gCv7JNEjzay7ucv9C",
    "url": "https://www.theforage.com/completion-certificates/3W4C6QjJzfhEmi4Ay/WknMT9xuFHr8MaB8T_3W4C6QjJzfhEmi4Ay_69db377f0cf78092643fd002_1777041949763_completion_certificate.pdf",
    "domain": "consulting",
    "isNew": false
  },
  {
    "name": "Yuva AI for All",
    "issuer": "NIELIT",
    "date": "Apr 2026",
    "license": "2026041219055712-100010",
    "url": "",
    "domain": "ai",
    "isNew": false
  },
  {
    "name": "2026 SOA Student Case Study Challenge",
    "issuer": "Society of Actuaries",
    "date": "Apr 2026",
    "license": "",
    "url": "",
    "domain": "finance",
    "isNew": false
  },
  {
    "name": "NSE Financial Markets Certification \u2014 Level 4",
    "issuer": "NSE India",
    "date": "May 2025",
    "license": "Roll.No - 12697797",
    "url": "",
    "domain": "finance",
    "isNew": false
  },
  {
    "name": "NSE Financial Markets Certification \u2014 Level 2",
    "issuer": "NSE India",
    "date": "May 2023",
    "license": "Roll.No - 12196725",
    "url": "",
    "domain": "finance",
    "isNew": false
  }
];

export const certDomains = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & ML" },
  { id: "microsoft", label: "Microsoft" },
  { id: "data", label: "Data & Analytics" },
  { id: "consulting", label: "Consulting" },
  { id: "finance", label: "Finance & Actuarial" },
  { id: "prompt", label: "Prompt Eng" },
] as const;

export const totalSkillsCount = 50;
