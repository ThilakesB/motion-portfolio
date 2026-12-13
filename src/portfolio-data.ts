export type PortfolioEntry = {
  title: string
  detail: string
  timeframe?: string
  href?: string
  linkText?: string
}

export const EXPERIENCE: PortfolioEntry[] = [
  { title: "Team Lead", detail: "HGRD Edu Tech · Mentored students and helped lead team activities." },
  { title: "Data Visualization Job Simulation", detail: "Tata Group / Forage · Built Power BI dashboards for business questions." },
  { title: "AI Solutions Intern", detail: "Cube AI Solutions · Contributed to AI and software workflows." },
  { title: "Outreach & Technical Team Member", detail: "CodeSapiens · Helped connect students, support events, and contribute to technical activities." },
  { title: "Cybersecurity Intern", detail: "Rinex Technology · Worked on defensive vulnerability analysis." },
  { title: "Python Intern", detail: "Cybernuts · Developed experience with Python." },
  { title: "Social Media Club Member", detail: "Gnanamani College of Technology · Supported campus content, events, and outreach." },
]

export const EDUCATION: PortfolioEntry[] = [
  { title: "B.E. in Computer Science and Engineering", detail: "Gnanamani College of Technology, Namakkal", timeframe: "2023–2027 (expected)" },
  { title: "Grades 6–12", detail: "Government Higher Secondary School, Mangalapuram", timeframe: "Completed in 2023" },
]

export const CREDENTIALS: PortfolioEntry[] = [
  { title: "Microsoft Certified: SQL AI Developer Associate", detail: "Microsoft", timeframe: "August 2026 · Valid through August 2027", href: "https://www.linkedin.com/posts/thilakeswaran-b-50b431280_microsoftcertified-sqlai-artificialintelligence-ugcPost-7497468421199106048-Cncb/", linkText: "View announcement" },
  { title: "Data Science Job Simulation", detail: "BCG X / Forage", timeframe: "May 2026" },
  { title: "Introduction to Linux (LFS101)", detail: "The Linux Foundation", timeframe: "August 2025" },
  { title: "MongoDB Basics for Students", detail: "MongoDB", timeframe: "June 2025", href: "https://www.credly.com/badges/b3f42852-ccd5-4e71-8ec4-826c7a3b955f" },
  { title: "Open Source Hackathon Certificate", detail: "Elite Coders" },
  { title: "GitHub Foundations", detail: "GitHub / Microsoft Learn", href: "https://learn.microsoft.com/en-in/users/bthilakeswaran-4249/credentials/c3a835ea624e6c61" },
  { title: "Red Hat AI Foundations: Executive Skills", detail: "Red Hat", timeframe: "March 2026", href: "https://www.credly.com/badges/09e2a675-47e9-4ace-8f94-6f386ff31308" },
  { title: "Python Essentials 1", detail: "Cisco Networking Academy & OpenEDG", timeframe: "August 2025" },
  { title: "Design and Development of Line Follower Robot", detail: "VIPA Robotics, Erode", timeframe: "February 2025" },
]

export const PROFILE_LINKS = [
  { title: "LinkedIn", href: "https://www.linkedin.com/in/thilakeswaran-b-50b431280" },
  { title: "GitHub", href: "https://github.com/ThilakesB" },
  { title: "Credly", href: "https://www.credly.com/users/thilak.x" },
  { title: "TryHackMe", href: "https://tryhackme.com/p/Thilakeswaran" },
  { title: "Microsoft Learn", href: "https://learn.microsoft.com/en-in/users/bthilakeswaran-4249/" },
  { title: "Hugging Face", href: "https://huggingface.co/thilakx" },
  { title: "Google Developers", href: "https://me.developers.google.com/u/108189352409376883403" },
  { title: "AWS Builder Center", href: "https://builder.aws.com/community/@thilakeswaranb" },
  { title: "Portfolio Card", href: "https://thilakesb.github.io/Portfolio_Card-v2/" },
]
export const RESUME_URL = "https://thilakesb.vercel.app/assets/Thilakeswaran%27s%20Resume.pdf"

export const PROJECTS = [
  {
    "title": "Framecut",
    "detail": "A browser tool that turns videos into JPGs and downloads them as a ZIP without uploading the video.",
    "category": "Web tool",
    "year": "2026",
    "skills": [
      "JavaScript",
      "Canvas",
      "HTML"
    ],
    "features": [
      "Sample by frame count or frames per second",
      "Download individual JPGs or a ZIP"
    ],
    "href": "https://thilakesb.github.io/framecut/"
  },
  {
    "title": "Bank of Librio",
    "detail": "An AI assistant that answers questions about banking documents and shows its sources.",
    "category": "Applied AI",
    "year": "2026",
    "skills": [
      "Python",
      "FastAPI",
      "React",
      "ChromaDB",
      "Gemini"
    ],
    "features": [
      "Document indexing and retrieval",
      "Source-grounded question answering"
    ],
    "href": "https://github.com/ThilakesB/Bank-of-Librio"
  },
  {
    "title": "Textile Inventory ERP",
    "detail": "An ERP application for textile procurement, stock movements, and reporting.",
    "category": "Full-Stack",
    "year": "2026",
    "skills": [
      "FastAPI",
      "React",
      "PostgreSQL",
      "SQLAlchemy"
    ],
    "features": [
      "Purchase requests and orders",
      "Goods receipts and inventory issues",
      "Inventory reports"
    ],
    "href": "https://thilakesb.github.io/developer-portfolio/projects/textile-erp/"
  },
  {
    "title": "Flux-ID",
    "detail": "A QR creator with custom center logos and a preview screen.",
    "category": "Web Application",
    "year": "2026",
    "skills": [
      "JavaScript",
      "Firebase",
      "QR codes"
    ],
    "features": [
      "QR code creation with a custom center logo",
      "Separate creation and display views"
    ],
    "href": "https://thilakesb.github.io/developer-portfolio/projects/flux-id/"
  },
  {
    "title": "Load Balancer System",
    "detail": "Distributes requests between multiple backend servers using round-robin scheduling.",
    "category": "Network Systems",
    "year": "",
    "skills": [
      "Round Robin",
      "Networking",
      "Load balancing"
    ],
    "features": [
      "Routes requests across multiple servers."
    ],
    "href": "https://thilakesb.github.io/developer-portfolio/projects/load-balancer/"
  },
  {
    "title": "Skin Disease Analyzer",
    "detail": "An educational AI prototype that explores image-based skin condition classification.",
    "category": "AI & Computer Vision",
    "year": "",
    "skills": [
      "AI",
      "Computer vision",
      "LLMs"
    ],
    "features": [
      "Explores possible classifications from skin images. Not for medical diagnosis."
    ],
    "href": "https://thilakesb.github.io/developer-portfolio/projects/skin-condition-analyzer/"
  },
  {
    "title": "n8n Workflow Automation",
    "detail": "Connects APIs and automates repetitive tasks with n8n workflows.",
    "category": "Automation",
    "year": "",
    "skills": [
      "n8n",
      "APIs"
    ],
    "features": [
      "Connects services and moves data between workflow steps."
    ],
    "href": "https://thilakesb.github.io/developer-portfolio/projects/n8n-automation/"
  },
  {
    "title": "Password Encryption & Decryption Tool",
    "detail": "A learning project that demonstrates encrypting and decrypting sample data.",
    "category": "Cryptography",
    "year": "",
    "skills": [
      "Cryptography",
      "Security"
    ],
    "features": [
      "Demonstrates reversible encryption on sample inputs."
    ],
    "href": "https://thilakesb.github.io/developer-portfolio/projects/password-encryption-tool/"
  },
  {
    "title": "SOC Automation for Cybersecurity",
    "detail": "Automates parts of security alert analysis and incident triage.",
    "category": "Defensive Security",
    "year": "",
    "skills": [
      "SOC",
      "Automation",
      "Security monitoring"
    ],
    "features": [
      "Streamlines review and analysis of security alerts."
    ],
    "href": "https://github.com/ThilakesB/SOC_WOEKFLOW"
  },
  {
    "title": "AI Examination Monitoring System",
    "detail": "A browser-based examination prototype with session controls for online tests.",
    "category": "Education Technology",
    "year": "",
    "skills": [
      "JavaScript",
      "Web development"
    ],
    "features": [
      "Explores tab restrictions and copy-paste controls during exams."
    ],
    "href": "https://thilakesb.github.io/developer-portfolio/projects/exam-monitoring/"
  },
  {
    "title": "AI Resume Analyzer",
    "detail": "Reviews résumés and suggests changes to improve their clarity and relevance.",
    "category": "Applied AI",
    "year": "",
    "skills": [
      "NLP",
      "Parsing",
      "AI"
    ],
    "features": [
      "Offers feedback on the structure and content of résumés."
    ],
    "href": "https://thilakesb.github.io/developer-portfolio/projects/ai-resume-analyzer/"
  },
  {
    "title": "Billing Software",
    "detail": "Creates invoices and tracks customer transactions.",
    "category": "Business Software",
    "year": "",
    "skills": [
      "Databases",
      "Invoicing"
    ],
    "features": [
      "Generates invoices and maintains customer transaction records."
    ],
    "href": "https://thilakesb.github.io/developer-portfolio/projects/billing-software/"
  },
  {
    "title": "Mercy: AI Court Management",
    "detail": "A court workflow prototype with a document assistant built around retrieval-augmented generation.",
    "category": "Applied AI",
    "year": "",
    "skills": [
      "RAG",
      "Document search",
      "AI"
    ],
    "features": [
      "Supports document-based questions and court workflow organization."
    ],
    "href": "https://github.com/ThilakesB/Mercy"
  },
  {
    "title": "ERP for Hatchery & Flight Operations",
    "detail": "Business software covering hatchery workflows and flight logistics.",
    "category": "ERP Systems",
    "year": "",
    "skills": [
      "ERP",
      "Operations",
      "Logistics"
    ],
    "features": [
      "Organizes operational records and workflows for both domains."
    ],
    "href": "https://github.com/ThilakesB/odoo-hackathon-2026"
  }
]

export const SKILLS = [["Languages & web","Python","Java","C++","JavaScript","TypeScript","HTML","CSS","SQL"],["Full-stack & data","React","Next.js","Tailwind CSS","Node.js","Bun","FastAPI","Flask","PostgreSQL","Power BI"],["AI & machine learning","TensorFlow","PyTorch","Keras","Scikit-Learn","OpenCV","Pandas","NumPy","Matplotlib","MLflow","Streamlit","Hugging Face","LangChain","Gemini","Claude","ChatGPT"],["Cloud, security & tooling","Docker","Microsoft Azure","Linux","Git","GitHub","n8n","MCP","Prometheus","Grafana","Visual Studio Code"]]


export const EVENTS: PortfolioEntry[] = [
  { title: "WeAreDevelopers Conference India", detail: "Explored agentic software development and multi-agent workflows in Bengaluru.", timeframe: "25–26 November 2026" },
  { title: "DevFest Salem", detail: "Completed DevFest BINGO and took part in sessions on Gemini, cloud fundamentals, and securing agent environments.", timeframe: "November 2026 · GDG Salem" },
  { title: "Hackverse 2026", detail: "Built a productivity tool for judges with a team of three during a 24-hour hackathon.", timeframe: "10–11 October 2026 · RCET, Thrissur", href: "https://github.com/ThilakesB/Mercy", linkText: "View the project" },
  { title: "CodeSapiens meetup", detail: "Joined student developers for community discussions, volunteering ideas, and the CodeSapiens Growth Challenge.", href: "https://www.linkedin.com/in/thilakeswaran-b-50b431280", linkText: "LinkedIn profile" },
]
